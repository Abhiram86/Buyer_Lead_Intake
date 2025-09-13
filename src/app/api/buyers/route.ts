import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";

export async function GET(request: Request) {
  const buyers = await db.select().from(buyersTable);
  return new Response(JSON.stringify(buyers));
}
