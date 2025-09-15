import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";
import { getUserIdFromToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const userId = await getUserIdFromToken();
  console.log("userId is ", userId);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();

  const result = await db.insert(buyersTable).values(data).returning();
  return NextResponse.json(
    {
      message: `Buyer${result.length > 1 ? "s" : ""} created successfully`,
      buyer: result,
    },
    { status: 201 }
  );
}
