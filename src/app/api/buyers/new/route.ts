import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  const result = await db.insert(buyersTable).values(data).returning();
  return NextResponse.json(
    {
      message: `Buyer${data.length > 1 ? "s" : ""} created successfully`,
      buyer: result,
    },
    { status: 201 }
  );
}
