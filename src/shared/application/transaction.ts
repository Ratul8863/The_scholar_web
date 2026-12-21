import "server-only";

import type { ClientSession, TransactionOptions } from "mongodb";
import { getMongoClientPromise } from "@/shared/infrastructure/mongodb";

const transactionOptions: TransactionOptions = {
  readConcern: { level: "snapshot" },
  writeConcern: { w: "majority" },
  readPreference: "primary",
};

export async function withTransaction<T>(
  operation: (session: ClientSession) => Promise<T>,
): Promise<T> {
  const client = await getMongoClientPromise();
  const session = client.startSession();
  try {
    let result: T | undefined;
    let completed = false;
    await session.withTransaction(async () => {
      result = await operation(session);
      completed = true;
    }, transactionOptions);
    if (!completed) {
      throw new Error("Transaction did not complete");
    }
    return result as T;
  } finally {
    await session.endSession();
  }
}
