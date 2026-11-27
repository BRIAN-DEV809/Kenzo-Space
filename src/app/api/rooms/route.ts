import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rooms } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db.select().from(rooms).orderBy(rooms.name);
    return NextResponse.json({ rooms: all });
  } catch { return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 }); }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    const [room] = await db.insert(rooms).values({
      name: body.name, type: body.type, description: body.description, capacity: body.capacity,
      pricePerHour: body.pricePerHour, pricePerDay: body.pricePerDay || null,
      imageUrl: body.imageUrl || null, amenities: body.amenities || [], location: body.location || null,
      isAvailable: body.isAvailable !== false,
    }).returning();
    return NextResponse.json({ room }, { status: 201 });
  } catch { return NextResponse.json({ error: "Failed to create room" }, { status: 500 }); }
}
