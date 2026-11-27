import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { name, phone } = await req.json();
    const [user] = await db.update(users).set({ name, phone, updatedAt: new Date() }).where(eq(users.id, session.userId)).returning();
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role } });
  } catch { return NextResponse.json({ error: "Failed to update profile" }, { status: 500 }); }
}
