import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { payments, bookings } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { initiateSTKPush } from "@/lib/mpesa";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { bookingId, phone } = await req.json();
    if (!bookingId || !phone) return NextResponse.json({ error: "bookingId and phone are required" }, { status: 400 });

    const [booking] = await db.select().from(bookings).where(eq(bookings.id, bookingId));
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    if (booking.userId !== session.userId && session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 403 });

    const result = await initiateSTKPush({ phone, amount: Number(booking.totalAmount), bookingId, description: `KenzoSpace Booking #${bookingId}` });

    const [payment] = await db.insert(payments).values({
      bookingId, userId: session.userId, amount: booking.totalAmount,
      status: "pending", mpesaCheckoutId: result.checkoutRequestId, mpesaPhone: phone,
    }).returning();

    return NextResponse.json({ payment, checkoutRequestId: result.checkoutRequestId });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Failed to initiate payment";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
