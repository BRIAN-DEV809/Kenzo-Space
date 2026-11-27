"use client";
import { useState, useEffect } from "react";
import { Search, CheckCircle, XCircle, Clock, Flag } from "lucide-react";

type Booking = {
  id:number; startDate:string; endDate:string; totalAmount:string; status:string;
  guestCount:number; notes:string; createdAt:string;
  room?:{name:string;type:string}; package?:{name:string}; user?:{name:string;email:string};
};

const STATUS_STYLES: Record<string,string> = {
  pending:"bg-yellow-100 text-yellow-700", confirmed:"bg-green-100 text-green-700",
  cancelled:"bg-red-100 text-red-700", completed:"bg-slate-100 text-slate-500",
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filtered, setFiltered] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/bookings");
    if (res.ok) { const d = await res.json(); setBookings(d.bookings||[]); setFiltered(d.bookings||[]); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  useEffect(() => {
    let list = bookings;
    if (statusFilter !== "all") list = list.filter(b=>b.status===statusFilter);
    if (search) list = list.filter(b=>b.user?.name?.toLowerCase().includes(search.toLowerCase())||String(b.id).includes(search));
    setFiltered(list);
  }, [search, statusFilter, bookings]);

  async function updateStatus(id: number, status: string) {
    await fetch(`/api/bookings/${id}`, { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({status}) });
    load();
  }

  return (
    <div className="p-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">All Bookings</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage all space bookings</p>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by client name or booking ID..." className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        {loading ? <div className="text-center py-16 text-slate-400">Loading...</div> : filtered.length === 0 ? <div className="text-center py-16 text-slate-400">No bookings found</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-4 py-3">Client</th>
                  <th className="text-left px-4 py-3">Space</th>
                  <th className="text-left px-4 py-3">Dates</th>
                  <th className="text-left px-4 py-3">Amount</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(b=>(
                  <tr key={b.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{b.user?.name||"Unknown"}</div>
                      <div className="text-xs text-slate-400">{b.user?.email}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{b.room?.name||b.package?.name||"—"}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(b.startDate).toLocaleDateString("en-KE",{day:"2-digit",month:"short"})}{" – "}
                      {new Date(b.endDate).toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">KES {Number(b.totalAmount).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${STATUS_STYLES[b.status]||"bg-slate-100 text-slate-500"}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {b.status==="pending"&&<button onClick={()=>updateStatus(b.id,"confirmed")} className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Confirm"><CheckCircle className="w-3.5 h-3.5" /></button>}
                        {(b.status==="pending"||b.status==="confirmed")&&<button onClick={()=>updateStatus(b.id,"cancelled")} className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100" title="Cancel"><XCircle className="w-3.5 h-3.5" /></button>}
                        {b.status==="confirmed"&&<button onClick={()=>updateStatus(b.id,"completed")} className="p-1.5 bg-slate-100 text-slate-500 rounded-lg hover:bg-slate-200" title="Mark Complete"><Flag className="w-3.5 h-3.5" /></button>}
                      </div>
                    </td>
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
