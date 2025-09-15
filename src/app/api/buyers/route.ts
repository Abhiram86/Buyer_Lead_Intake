import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";
import { desc, ilike, or } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("search");
  const pattern = `%${query}%`;
  if (query && query?.length > 0) {
    const buyers = await db
      .select()
      .from(buyersTable)
      .where(
        or(
          ilike(buyersTable.fullName, pattern),
          ilike(buyersTable.phone, pattern),
          ilike(buyersTable.notes, pattern)
        )
      )
      .orderBy(desc(buyersTable.updatedAt));
    // console.log(buyers);

    return new Response(JSON.stringify(buyers));
  }
  const buyers = await db
    .select()
    .from(buyersTable)
    .orderBy(desc(buyersTable.updatedAt));
  return new Response(JSON.stringify(buyers));
}
