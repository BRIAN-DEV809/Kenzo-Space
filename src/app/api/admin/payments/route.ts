import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { payments, users } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const all = await db.select({
      id: payments.id, amount: payments.amount, status: payments.status,
      mpesaCheckoutId: payments.mpesaCheckoutId, mpesaReceiptNumber: payments.mpesaReceiptNumber,
      mpesaPhone: payments.mpesaPhone, paidAt: payments.paidAt, createdAt: payments.createdAt,
      user: { name: users.name, email: users.email },
    })
    .from(payments)
    .leftJoin(users, eq(payments.userId, users.id))
    .orderBy(desc(payments.createdAt));
    return NextResponse.json({ payments: all });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Failed to fetch payments" }, { status: 500 }); }
}
