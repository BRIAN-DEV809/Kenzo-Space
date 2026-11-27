import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { bookings, payments } from "@/lib/db/schema";
import { eq, count, sum, desc } from "drizzle-orm";
import { Calendar, CheckCircle, Clock, CreditCard } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const [totalBookings] = await db.select({ count: count() }).from(bookings).where(eq(bookings.userId, session.userId));
  const [pending] = await db.select({ count: count() }).from(bookings).where(eq(bookings.userId, session.userId));
  const [totalSpent] = await db.select({ sum: sum(payments.amount) }).from(payments).where(eq(payments.userId, session.userId));
  const recentBookings = await db.select().from(bookings).where(eq(bookings.userId, session.userId)).orderBy(desc(bookings.createdAt)).limit(5);

  const stats = [
    { label: "Total Bookings", value: totalBookings.count, icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pending", value: pending.count, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Total Spent", value: `KES ${Number(totalSpent.sum || 0).toLocaleString()}`, icon: CreditCard, color: "text-teal-600", bg: "bg-teal-50" },
    { label: "Completed", value: 0, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {session.name.split(" ")[0]}</h1>
        <p className="text-slate-500 text-sm mt-0.5">Here is an overview of your account</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center mb-3`}>
              <s.icon className={`w-4.5 h-4.5 ${s.color}`} />
            </div>
            <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Recent Bookings</h2>
        </div>
        {recentBookings.length === 0 ? (
          <div className="text-center py-12 text-slate-400">No bookings yet</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentBookings.map(b => (
              <div key={b.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-slate-900">Booking #{b.id}</div>
                  <div className="text-xs text-slate-400">{new Date(b.startDate).toLocaleDateString("en-KE")}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${b.status==="confirmed"?"bg-green-100 text-green-700":b.status==="pending"?"bg-yellow-100 text-yellow-700":"bg-slate-100 text-slate-500"}`}>{b.status}</span>
                  <span className="text-sm font-semibold text-slate-900">KES {Number(b.totalAmount).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
