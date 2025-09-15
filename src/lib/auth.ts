import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function getUserIdFromToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    if (typeof decoded === "string" || !decoded.id) {
      return null;
    }
    return decoded.id;
  } catch (error) {
    return null;
  }
}
