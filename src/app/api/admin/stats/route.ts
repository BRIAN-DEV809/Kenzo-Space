import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bookings, payments, users } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { count, sum, eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const [totalBookings] = await db.select({ count: count() }).from(bookings);
    const [totalUsers] = await db.select({ count: count() }).from(users);
    const [totalRevenue] = await db.select({ sum: sum(payments.amount) }).from(payments).where(eq(payments.status, "paid"));
    const [pendingBookings] = await db.select({ count: count() }).from(bookings).where(eq(bookings.status, "pending"));
    return NextResponse.json({
      totalBookings: totalBookings.count, totalUsers: totalUsers.count,
      totalRevenue: totalRevenue.sum || "0", pendingBookings: pendingBookings.count,
    });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 }); }
}
