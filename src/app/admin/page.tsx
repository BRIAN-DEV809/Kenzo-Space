import { db } from "@/lib/db";
import { bookings, payments, users, rooms } from "@/lib/db/schema";
import { count, sum, eq, desc } from "drizzle-orm";
import { Users, Calendar, CreditCard, Building2, Clock, CheckCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [totalBookings] = await db.select({ count: count() }).from(bookings);
  const [totalUsers] = await db.select({ count: count() }).from(users);
  const [totalRevenue] = await db.select({ sum: sum(payments.amount) }).from(payments).where(eq(payments.status, "paid"));
  const [totalRooms] = await db.select({ count: count() }).from(rooms);
  const [pendingB] = await db.select({ count: count() }).from(bookings).where(eq(bookings.status, "pending"));
  const [confirmedB] = await db.select({ count: count() }).from(bookings).where(eq(bookings.status, "confirmed"));
  const recentBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(10);

  const stats = [
    { label: "Total Bookings", value: totalBookings.count, icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Total Users", value: totalUsers.count, icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Revenue", value: `KES ${Number(totalRevenue.sum || 0).toLocaleString()}`, icon: CreditCard, color: "text-teal-600", bg: "bg-teal-50" },
    { label: "Rooms", value: totalRooms.count, icon: Building2, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  return (
    <div className="p-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm mt-0.5">Overview of KenzoSpace operations</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Pending Bookings", value: pendingB.count, icon: Clock, color: "text-yellow-600" },
          { label: "Confirmed Bookings", value: confirmedB.count, icon: CheckCircle, color: "text-green-600" },
          { label: "Total Paid", value: `KES ${Number(totalRevenue.sum || 0).toLocaleString()}`, icon: CreditCard, color: "text-teal-600" },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
            <s.icon className={`w-6 h-6 ${s.color}`} />
            <div>
              <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
            </div>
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
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-4 py-3">ID</th>
                  <th className="text-left px-4 py-3">Amount</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentBookings.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-900">#{b.id}</td>
                    <td className="px-4 py-3 font-semibold text-teal-600">KES {Number(b.totalAmount).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${b.status==="confirmed"?"bg-green-100 text-green-700":b.status==="pending"?"bg-yellow-100 text-yellow-700":b.status==="cancelled"?"bg-red-100 text-red-700":"bg-slate-100 text-slate-500"}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{new Date(b.createdAt).toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
