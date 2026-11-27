import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { payments } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const checkoutId = req.nextUrl.searchParams.get("checkoutId");
    if (!checkoutId) return NextResponse.json({ error: "checkoutId required" }, { status: 400 });
    const [payment] = await db.select().from(payments).where(eq(payments.mpesaCheckoutId, checkoutId));
    if (!payment) return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    return NextResponse.json({ payment });
  } catch { return NextResponse.json({ error: "Failed to fetch status" }, { status: 500 }); }
}
