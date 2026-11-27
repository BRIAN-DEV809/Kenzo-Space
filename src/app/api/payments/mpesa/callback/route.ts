import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { payments, bookings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = body?.Body?.stkCallback;
    if (!result) return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });

    const checkoutRequestId = result.CheckoutRequestID;
    const resultCode = result.ResultCode;

    const [payment] = await db.select().from(payments).where(eq(payments.mpesaCheckoutId, checkoutRequestId));
    if (!payment) return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });

    if (resultCode === 0) {
      const items = result.CallbackMetadata?.Item || [];
      const get = (name: string) => items.find((i: { Name: string; Value: unknown }) => i.Name === name)?.Value;
      const receiptNumber = get("MpesaReceiptNumber") as string;
      const amount = get("Amount") as number;

      await db.update(payments).set({ status: "paid", mpesaReceiptNumber: receiptNumber, paidAt: new Date() }).where(eq(payments.id, payment.id));
      await db.update(bookings).set({ status: "confirmed", updatedAt: new Date() }).where(eq(bookings.id, payment.bookingId));
    } else {
      await db.update(payments).set({ status: "failed" }).where(eq(payments.id, payment.id));
    }
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  } catch { return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" }); }
}
