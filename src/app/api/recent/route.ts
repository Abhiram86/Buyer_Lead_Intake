import { db } from "@/db/config";
import { buyer_history, buyersTable, usersTable } from "@/db/schema";
import { count, eq, desc } from "drizzle-orm";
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
    const history = await tx
      .select({
        id: buyer_history.id,
        buyerName: buyersTable.fullName,
        changedBy: usersTable.name,
        changedAt: buyer_history.changedAt,
        diff: buyer_history.diff,
      })
      .from(buyer_history)
      .leftJoin(buyersTable, eq(buyersTable.id, buyer_history.buyerId))
      .leftJoin(usersTable, eq(usersTable.id, buyer_history.changedBy))
      .orderBy(desc(buyer_history.changedAt))
      .limit(4);

    const formattedHistory = history.map((item) => ({
      id: item.id,
      buyerName: item.buyerName,
      updatedBy: item.changedBy,
      updatedAt: item.changedAt,
      desc: Object.entries(
        item.diff as Record<string, { old: string; new: string }>
      )
        .map(([key, value]) => `${key}: ${value.old} → ${value.new}`)
        .join(", "),
    }));

    return {
      stats: {
        total: buyersCount[0].total,
        converted: converted[0].total,
        dropped: dropped[0].total,
      },
      history: formattedHistory,
    };
  });

  return NextResponse.json(highlights, { status: 200 });
}
