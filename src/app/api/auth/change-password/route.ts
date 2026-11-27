import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { getSession, verifyPassword, hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { currentPassword, newPassword } = await req.json();
    const [user] = await db.select().from(users).where(eq(users.id, session.userId));
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
    const valid = await verifyPassword(currentPassword, user.passwordHash || "");
    if (!valid) return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
    const hash = await hashPassword(newPassword);
    await db.update(users).set({ passwordHash: hash, updatedAt: new Date() }).where(eq(users.id, session.userId));
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Failed to change password" }, { status: 500 }); }
}
