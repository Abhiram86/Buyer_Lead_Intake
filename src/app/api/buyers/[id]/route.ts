import { buyerSchema } from "@/components/Buyers/BuyerForm";
import { db } from "@/db/config";
import { buyersTable } from "@/db/schema";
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
  try {
    const body = await request.json();
    // console.log(body);
    const updatedBuyer = await db
      .update(buyersTable)
      // @ts-ignore
      .set(body)
      .where(eq(buyersTable.id, id))
      .returning();

    if (updatedBuyer.length === 0) {
      return NextResponse.json({ message: "Buyer not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Buyer updated successfully",
      buyer: updatedBuyer[0],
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
