import { db } from "@/db/config";
import { buyer_history, buyersTable, historyRelations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const buyer = await db
      .select()
      .from(buyersTable)
      .where(eq(buyersTable.id, id));
    if (!buyer) {
      return NextResponse.json({ message: "Buyer not found" }, { status: 404 });
    }
    return NextResponse.json(buyer[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error fetching buyer" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  try {
    const updatedBuyer = await db.transaction(async (tx) => {
      const old: Record<string, any>[] = await tx
        .select()
        .from(buyersTable)
        .where(eq(buyersTable.id, id));
      const updated: Record<string, any>[] = await tx
        .update(buyersTable)
        .set(body)
        .where(eq(buyersTable.id, id))
        .returning();

      const diff: Record<string, { old: any; new: any }> = {};
      for (const key of Object.keys(body)) {
        if (key === "updatedAt" || key === "ownerId") continue;
        if (Array.isArray(body[key])) {
          if (JSON.stringify(old[0][key]) !== JSON.stringify(body[key])) {
            diff[key] = { old: old[0][key], new: updated[0][key] };
          }
        } else if (old[0][key] !== body[key]) {
          diff[key] = { old: old[0][key], new: updated[0][key] };
        }
      }

      await tx.insert(buyer_history).values({
        buyerId: id,
        changedBy: body.ownerId,
        diff: diff,
      });

      return updated[0];
    });
    if (!updatedBuyer) {
      return NextResponse.json({ message: "Buyer not found" }, { status: 404 });
    }
    return NextResponse.json({
      message: "Buyer updated successfully",
      buyer: updatedBuyer,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error updating buyer" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const deletedBuyer = await db
      .delete(buyersTable)
      .where(eq(buyersTable.id, id))
      .returning({
        id: buyersTable.id,
      });
    if (deletedBuyer.length === 0) {
      return NextResponse.json({ message: "Buyer not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Buyer deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error deleting buyer" },
      { status: 500 }
    );
  }
}
