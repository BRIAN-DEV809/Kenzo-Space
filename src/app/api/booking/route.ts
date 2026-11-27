import { NextRequest, NextResponse } from "next/server";

type Booking = { id: string; name: string; email: string; phone: string; suite: string; date: string; duration: string; notes: string; createdAt: string };
const bookings: Booking[] = [];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, suite, date, duration, notes } = body;
  if (!name || !email || !suite || !date) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const booking: Booking = { id: `BK-${Date.now()}`, name, email, phone: phone || "", suite, date, duration: duration || "1", notes: notes || "", createdAt: new Date().toISOString() };
  bookings.push(booking);
  return NextResponse.json({ success: true, bookingId: booking.id, booking }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ bookings });
}
