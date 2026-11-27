import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bookings, rooms, packages, users } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const query = db.select({
      id: bookings.id, startDate: bookings.startDate, endDate: bookings.endDate,
      totalAmount: bookings.totalAmount, status: bookings.status, notes: bookings.notes,
      guestCount: bookings.guestCount, createdAt: bookings.createdAt,
      room: { id: rooms.id, name: rooms.name, type: rooms.type },
      package: { id: packages.id, name: packages.name },
      user: { id: users.id, name: users.name, email: users.email },
    })
    .from(bookings)
    .leftJoin(rooms, eq(bookings.roomId, rooms.id))
    .leftJoin(packages, eq(bookings.packageId, packages.id))
    .leftJoin(users, eq(bookings.userId, users.id))
    .orderBy(desc(bookings.createdAt));

    const all = session.role === "admin"
      ? await query
      : await query.where(eq(bookings.userId, session.userId));

    return NextResponse.json({ bookings: all });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 }); }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    const { roomId, packageId, startDate, endDate, totalAmount, notes, guestCount } = body;
    if (!startDate || !endDate || !totalAmount) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    const [booking] = await db.insert(bookings).values({
      userId: session.userId, roomId: roomId || null, packageId: packageId || null,
      startDate: new Date(startDate), endDate: new Date(endDate),
      totalAmount: String(totalAmount), notes: notes || null, guestCount: guestCount || 1,
    }).returning();
    return NextResponse.json({ booking }, { status: 201 });
  } catch (e) { console.error(e); return NextResponse.json({ error: "Failed to create booking" }, { status: 500 }); }
}
