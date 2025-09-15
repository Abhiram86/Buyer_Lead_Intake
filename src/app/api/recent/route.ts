import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";
import { count, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const highlights = await db.transaction(async (tx) => {
    const buyersCount = await tx.select({ total: count() }).from(buyersTable);
    const converted = await tx
      .select({ total: count() })
      .from(buyersTable)
      .where(eq(buyersTable.status, "Converted"));
    const dropped = await tx
      .select({ total: count() })
      .from(buyersTable)
      .where(eq(buyersTable.status, "Dropped"));

    return {
      total: buyersCount[0].total,
      converted: converted[0].total,
      dropped: dropped[0].total,
    };
  });

  return NextResponse.json(highlights, { status: 200 });
}
