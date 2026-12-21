import "server-only";

import { MongoClient, type Db } from "mongodb";
import { getServerEnv } from "@/server/env";

type MongoCache = {
  client: MongoClient;
  promise: Promise<MongoClient>;
};

const globalMongo = globalThis as typeof globalThis & {
  __theScholarMongo?: MongoCache;
};

function createClient(uri: string): MongoClient {
  return new MongoClient(uri, {
    appName: "the-scholar",
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    serverSelectionTimeoutMS: 5_000,
    connectTimeoutMS: 10_000,
    retryWrites: true,
    writeConcern: { w: "majority" },
  });
}

export function getMongoClientPromise(): Promise<MongoClient> {
  const existing = globalMongo.__theScholarMongo;
  if (existing) {
    return existing.promise;
  }

  const env = getServerEnv();
  const client = createClient(env.MONGODB_URI);
  const promise = client.connect().catch((error: unknown) => {
    if (globalMongo.__theScholarMongo?.client === client) {
      delete globalMongo.__theScholarMongo;
    }
    throw error;
  });

  globalMongo.__theScholarMongo = { client, promise };
  return promise;
}

export async function getDatabase(): Promise<Db> {
  const env = getServerEnv();
  const client = await getMongoClientPromise();
  return client.db(env.MONGODB_DB);
}

export async function closeMongoClient(): Promise<void> {
  const existing = globalMongo.__theScholarMongo;
  if (!existing) {
    return;
  }
  delete globalMongo.__theScholarMongo;
  await existing.client.close();
}
