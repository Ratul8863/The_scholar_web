import { betterAuth, getCurrentAdapter } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { admin } from "better-auth/plugins/admin";
import { twoFactor } from "better-auth/plugins/two-factor";
import { MongoClient, type Db } from "mongodb";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27018/?directConnection=true";
const databaseName = `the_scholar_spike_auth_${Date.now()}`;
const baseURL = "http://localhost:3000";
const password = "Spike-Password-123!";

const blockedAdminPaths = [
  "/admin/create-user",
  "/admin/list-users",
  "/admin/get-user",
  "/admin/set-role",
  "/admin/set-user-password",
  "/admin/update-user",
  "/admin/ban-user",
  "/admin/unban-user",
  "/admin/list-user-sessions",
  "/admin/revoke-user-session",
  "/admin/revoke-user-sessions",
  "/admin/impersonate-user",
  "/admin/stop-impersonating",
  "/admin/remove-user",
  "/admin/has-permission",
];

const disabledPaths = [...blockedAdminPaths, "/sign-up/email", "/delete-user"];

let client: MongoClient;
let db: Db;
let adminCookie = "";

type HookObservation = {
  phase: string;
  adapterAvailable: boolean;
  auditWrite: string;
};
const hookObservations: HookObservation[] = [];
let failBeforeHook = false;
let failAfterHook = false;

const missingAdapter = { unavailable: true } as unknown as NonNullable<
  Awaited<ReturnType<typeof getCurrentAdapter>>
>;

async function writeAudit(phase: string, entityId: string): Promise<void> {
  const adapter = await getCurrentAdapter(missingAdapter);
  let auditWrite = "written through current adapter";
  try {
    if (adapter !== missingAdapter) {
      await adapter.create({
        model: "spikeAudit",
        data: { action: phase, entityId, at: new Date() },
      });
    } else {
      auditWrite = "current adapter unavailable; written through MongoDB driver";
      await db.collection("spikeAudit").insertOne({ action: phase, entityId, at: new Date() });
    }
  } catch (error) {
    auditWrite = `adapter write failed: ${error instanceof Error ? error.message : "error"}`;
    await db.collection("spikeAudit").insertOne({ action: phase, entityId, at: new Date() });
  }
  hookObservations.push({ phase, adapterAvailable: adapter !== missingAdapter, auditWrite });
}

function createAuth(options: { disablePaths: boolean }) {
  return betterAuth({
    baseURL,
    secret: "phase-01-spike-secret-value-with-sufficient-length",
    database: mongodbAdapter(db, { client }),
    emailAndPassword: { enabled: true },
    plugins: [admin(), twoFactor()],
    ...(options.disablePaths ? { disabledPaths } : {}),
    user: {
      additionalFields: {
        spikeAudit: {
          type: "string",
          required: false,
          input: false,
        },
      },
    },
    databaseHooks: {
      user: {
        update: {
          before: async (user) => {
            await writeAudit("user.update.before", String(user.id ?? "unknown"));
            if (failBeforeHook) {
              throw new Error("forced audit failure before update");
            }
          },
          after: async (user) => {
            await writeAudit("user.update.after", user.id);
            if (failAfterHook) {
              throw new Error("forced audit failure after update");
            }
          },
        },
      },
    },
  });
}

async function signIn(auth: ReturnType<typeof createAuth>, email: string): Promise<string> {
  const response = await auth.handler(post("/sign-in/email", { email, password }));
  expect(response.status).toBe(200);
  return response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";")[0])
    .join("; ");
}

function post(path: string, body: unknown, cookie?: string): Request {
  return new Request(`${baseURL}/api/auth${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: baseURL,
      ...(cookie ? { cookie } : {}),
    },
    body: JSON.stringify(body),
  });
}

async function staffUser() {
  return db.collection("user").findOne({ email: "staff@example.test" });
}

beforeAll(async () => {
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(databaseName);
});

afterAll(async () => {
  await db.dropDatabase();
  await client.close();
});

describe("D19 Better Auth compatibility spike", () => {
  it("loads the MongoDB adapter with the admin and two-factor plugins", async () => {
    const auth = createAuth({ disablePaths: false });
    const context = await auth.$context;
    expect(context.adapter.options?.adapterConfig.adapterId).toBe("mongodb-adapter");
    expect(typeof context.adapter.transaction).toBe("function");

    await auth.api.createUser({
      body: { email: "admin@example.test", password, name: "Spike Admin", role: "admin" },
    });
    await auth.api.createUser({
      body: { email: "staff@example.test", password, name: "Spike Staff", role: "user" },
    });
    adminCookie = await signIn(auth, "admin@example.test");
    expect(await db.collection("user").countDocuments()).toBe(2);
  });

  it("shows that direct admin HTTP endpoints change data when they are not blocked", async () => {
    const auth = createAuth({ disablePaths: false });
    const target = await staffUser();
    const response = await auth.handler(
      post("/admin/ban-user", { userId: String(target?._id), banReason: "spike" }, adminCookie),
    );
    const body = await response.text();
    console.log(`unblocked direct /admin/ban-user: HTTP ${response.status} ${body.slice(0, 200)}`);
    const banned = await staffUser();
    console.log(`staff banned after unblocked direct request: ${String(banned?.banned)}`);
    expect(banned?.banned).toBe(true);
    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
  });

  it("rejects blocked HTTP paths through disabledPaths without changing data", async () => {
    const auth = createAuth({ disablePaths: true });
    const target = await staffUser();
    const results: Record<string, number> = {};
    for (const path of disabledPaths) {
      const response = await auth.handler(
        post(
          path,
          { userId: String(target?._id), email: "new@example.test", password, name: "New" },
          adminCookie,
        ),
      );
      results[path] = response.status;
    }
    console.log("disabledPaths HTTP status by path:", JSON.stringify(results));
    for (const path of disabledPaths) {
      expect(results[path]).toBe(404);
    }
    expect((await staffUser())?.banned).not.toBe(true);
    expect(await db.collection("user").findOne({ email: "new@example.test" })).toBeNull();
  });

  it("records whether server-side API calls remain usable when paths are disabled", async () => {
    const auth = createAuth({ disablePaths: true });
    const target = await staffUser();
    let outcome = "succeeded";
    try {
      await auth.api.banUser({
        body: { userId: String(target?._id), banReason: "server-side spike" },
        headers: new Headers({ cookie: adminCookie }),
      });
    } catch (error) {
      outcome = `failed: ${error instanceof Error ? error.message || error.name : "error"}`;
    }
    const after = await staffUser();
    console.log(
      `server-side auth.api.banUser with disabledPaths: ${outcome}; banned=${String(after?.banned)}`,
    );
    expect(after?.banned).toBe(true);

    let unbanOutcome = "succeeded";
    try {
      await auth.api.unbanUser({
        body: { userId: String(target?._id) },
        headers: new Headers({ cookie: adminCookie }),
      });
    } catch (error) {
      unbanOutcome = `failed: ${error instanceof Error ? error.message || error.name : "error"}`;
    }
    console.log(
      `server-side auth.api.unbanUser with disabledPaths: ${unbanOutcome}; banned=${String((await staffUser())?.banned)}`,
    );
  });

  it("records whether audit writes in database hooks share the auth transaction", async () => {
    const auth = createAuth({ disablePaths: true });
    const target = await staffUser();
    const headers = new Headers({ cookie: adminCookie });

    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
    await db.collection("spikeAudit").deleteMany({});
    hookObservations.length = 0;

    let successOutcome = "succeeded";
    try {
      await auth.api.banUser({
        body: { userId: String(target?._id), banReason: "audit spike" },
        headers,
      });
    } catch (error) {
      successOutcome = `failed: ${error instanceof Error ? error.message || error.name : "error"}`;
    }
    const successfulAudits = await db.collection("spikeAudit").find({}).toArray();
    const successObservations = [...hookObservations];

    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
    await db.collection("spikeAudit").deleteMany({});
    hookObservations.length = 0;
    failBeforeHook = true;
    let beforeFailure = "no error";
    try {
      await auth.api.banUser({
        body: { userId: String(target?._id), banReason: "before failure" },
        headers,
      });
    } catch (error) {
      beforeFailure = error instanceof Error ? error.message || error.name : "error";
    } finally {
      failBeforeHook = false;
    }
    const bannedAfterBeforeFailure = (await staffUser())?.banned;
    const auditsAfterBeforeFailure = await db.collection("spikeAudit").countDocuments();

    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
    await db.collection("spikeAudit").deleteMany({});
    hookObservations.length = 0;
    failAfterHook = true;
    let afterFailure = "no error";
    try {
      await auth.api.banUser({
        body: { userId: String(target?._id), banReason: "after failure" },
        headers,
      });
    } catch (error) {
      afterFailure = error instanceof Error ? error.message || error.name : "error";
    } finally {
      failAfterHook = false;
    }
    const bannedAfterAfterFailure = (await staffUser())?.banned;
    const auditsAfterAfterFailure = await db.collection("spikeAudit").countDocuments();

    console.log(
      JSON.stringify(
        {
          successOutcome,
          successObservations,
          successfulAuditActions: successfulAudits.map((audit) => audit.action),
          beforeFailure,
          bannedAfterBeforeFailure,
          auditsAfterBeforeFailure,
          afterFailure,
          bannedAfterAfterFailure,
          auditsAfterAfterFailure,
        },
        null,
        2,
      ),
    );
    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
    expect(successObservations.length).toBeGreaterThan(0);
  });

  it("checks whether an application transaction can update an auth user and audit record together", async () => {
    const target = await staffUser();
    const session = client.startSession();
    try {
      await expect(
        session.withTransaction(async () => {
          await db
            .collection("user")
            .updateOne({ email: "staff@example.test" }, { $set: { banned: true } }, { session });
          await db
            .collection("auditLogs")
            .insertOne({ action: "staff.ban", entityId: String(target?._id) }, { session });
          throw new Error("forced rollback");
        }),
      ).rejects.toThrow("forced rollback");
    } finally {
      await session.endSession();
    }
    expect((await staffUser())?.banned).not.toBe(true);
    expect(await db.collection("auditLogs").countDocuments()).toBe(0);

    const commitSession = client.startSession();
    try {
      await commitSession.withTransaction(async () => {
        await db
          .collection("user")
          .updateOne(
            { email: "staff@example.test" },
            { $set: { banned: true } },
            { session: commitSession },
          );
        await db
          .collection("auditLogs")
          .insertOne(
            { action: "staff.ban", entityId: String(target?._id) },
            { session: commitSession },
          );
      });
    } finally {
      await commitSession.endSession();
    }
    expect((await staffUser())?.banned).toBe(true);
    expect(await db.collection("auditLogs").countDocuments()).toBe(1);
    await db
      .collection("user")
      .updateOne({ email: "staff@example.test" }, { $set: { banned: false } });
  });

  it("allows sign-in and session retrieval while staff-management paths are disabled", async () => {
    const auth = createAuth({ disablePaths: true });
    const cookie = await signIn(auth, "admin@example.test");
    const session = await auth.handler(
      new Request(`${baseURL}/api/auth/get-session`, { headers: { cookie, origin: baseURL } }),
    );
    expect(session.status).toBe(200);
    const body = (await session.json()) as { user?: { email?: string } } | null;
    expect(body?.user?.email).toBe("admin@example.test");
  });
});
