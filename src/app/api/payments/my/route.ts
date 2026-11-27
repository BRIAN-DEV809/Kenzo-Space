import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { payments } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const myPayments = await db.select().from(payments).where(eq(payments.userId, session.userId)).orderBy(desc(payments.createdAt));
    return NextResponse.json({ payments: myPayments });
  } catch { return NextResponse.json({ error: "Failed to fetch payments" }, { status: 500 }); }
}
