import { MongoClient } from "mongodb";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27018/?directConnection=true";
const databaseName = `the_scholar_spike_search_${Date.now()}`;
const indexName = "spike_search";

let client: MongoClient;

beforeAll(async () => {
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 5_000 });
  await client.connect();
});

afterAll(async () => {
  await client.db(databaseName).dropDatabase();
  await client.close();
});

async function waitForIndex(collectionName: string): Promise<Record<string, unknown>> {
  const collection = client.db(databaseName).collection(collectionName);
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline) {
    const indexes = (await collection.listSearchIndexes(indexName).toArray()) as Record<
      string,
      unknown
    >[];
    const index = indexes[0];
    if (index && (index.queryable === true || index.status === "READY")) {
      return index;
    }
    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }
  throw new Error("Search index did not become queryable within 90 seconds");
}

describe("Atlas Search availability spike", () => {
  it("creates a search index and returns matching documents through $search", async () => {
    const buildInfo = await client.db("admin").command({ buildInfo: 1 });
    const collection = client.db(databaseName).collection("search_spike");
    await collection.insertMany([
      { title: "Global Scholarship Programme", liveVersion: 1 },
      { title: "Research Fellowship", liveVersion: 1 },
      { title: "Community Webinar", liveVersion: 1 },
    ]);

    await collection.createSearchIndex({
      name: indexName,
      definition: {
        mappings: {
          dynamic: false,
          fields: {
            title: { type: "string" },
            liveVersion: { type: "number" },
          },
        },
      },
    });
    const index = await waitForIndex("search_spike");

    const results = await collection
      .aggregate([
        {
          $search: {
            index: indexName,
            text: { query: "scholarship", path: "title" },
          },
        },
        {
          $project: {
            _id: 1,
            title: 1,
            score: { $meta: "searchScore" },
            paginationToken: { $meta: "searchSequenceToken" },
          },
        },
        { $sort: { score: -1, _id: 1 } },
      ])
      .toArray();

    console.log(
      JSON.stringify({
        serverVersion: buildInfo.version,
        indexStatus: index.status,
        indexQueryable: index.queryable,
        results: results.map((result) => result.title),
        paginationTokenReturned: results.every(
          (result) => typeof result.paginationToken === "string",
        ),
      }),
    );

    expect(results.map((result) => result.title)).toEqual(["Global Scholarship Programme"]);
    expect(results[0]?.paginationToken).toBeTypeOf("string");
  });
});
