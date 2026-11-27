import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { packages } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db.select().from(packages).where(eq(packages.isActive, true)).orderBy(packages.price);
    return NextResponse.json({ packages: all });
  } catch { return NextResponse.json({ error: "Failed to fetch packages" }, { status: 500 }); }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    const [pkg] = await db.insert(packages).values({
      name: body.name, description: body.description, price: body.price, billingCycle: body.billingCycle,
      features: body.features || [], isPopular: body.isPopular || false, isActive: body.isActive !== false,
    }).returning();
    return NextResponse.json({ package: pkg }, { status: 201 });
  } catch { return NextResponse.json({ error: "Failed to create package" }, { status: 500 }); }
}
