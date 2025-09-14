import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
  const response = NextResponse.json({ message: "Logout successful" });
  response.cookies.set("token", "", { httpOnly: true, expires: new Date(0) });
  return response;
}
