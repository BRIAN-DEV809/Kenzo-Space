"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Calendar, Clock, Users, Building2, Package, ArrowRight, AlertCircle } from "lucide-react";
function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ type:searchParams.get("type")||"room", roomId:searchParams.get("roomId")||"", packageId:searchParams.get("packageId")||"", startDate:"", endDate:"", guestCount:"1", notes:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const update = (k: string, v: string) => setForm(f=>({...f,[k]:v}));
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    if (!form.startDate||!form.endDate) { setError("Please select dates"); setLoading(false); return; }
    const start = new Date(form.startDate); const end = new Date(form.endDate);
    if (end <= start) { setError("End date must be after start date"); setLoading(false); return; }
    const hours = (end.getTime()-start.getTime())/(1000*60*60);
    const amount = form.type==="package" ? 15000 : Math.max(1,Math.ceil(hours))*500;
    try {
      const res = await fetch("/api/bookings", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ roomId:form.type==="room"&&form.roomId?parseInt(form.roomId):null, packageId:form.type==="package"&&form.packageId?parseInt(form.packageId):null, startDate:form.startDate, endDate:form.endDate, totalAmount:amount, notes:form.notes, guestCount:parseInt(form.guestCount) }) });
      if (res.status===401) { router.push("/login?redirect=/booking"); return; }
      const data = await res.json();
      if (!res.ok) { setError(data.error||"Booking failed"); return; }
      router.push(`/dashboard/bookings?booked=${data.booking.id}`);
    } catch { setError("Network error. Try again."); }
    finally { setLoading(false); }
  }
  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-8"><h1 className="text-3xl font-bold text-slate-900">Book a Space</h1><p className="text-slate-500 mt-2">Reserve your workspace in minutes</p></div>
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          {error && <div className="mb-5 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm"><AlertCircle className="w-4 h-4 shrink-0"/>{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Booking type</label>
              <div className="grid grid-cols-2 gap-3">
                {[{val:"room",label:"Room / Desk",icon:Building2},{val:"package",label:"Package",icon:Package}].map(({val,label,icon:Icon})=>(
                  <button key={val} type="button" onClick={()=>update("type",val)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-colors ${form.type===val?"border-teal-500 bg-teal-50 text-teal-700":"border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                    <Icon className="w-4 h-4"/>{label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5"/>Start date & time</span></label><input type="datetime-local" value={form.startDate} onChange={e=>update("startDate",e.target.value)} required className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5"/>End date & time</span></label><input type="datetime-local" value={form.endDate} onChange={e=>update("endDate",e.target.value)} required className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
            </div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1"><Users className="w-3.5 h-3.5"/>Number of guests</span></label><input type="number" min="1" max="50" value={form.guestCount} onChange={e=>update("guestCount",e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Special requests (optional)</label><textarea value={form.notes} onChange={e=>update("notes",e.target.value)} rows={3} placeholder="Any special requirements..." className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"/></div>
            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-60">
              {loading?"Creating booking...":<><span>Confirm Booking</span><ArrowRight className="w-4 h-4"/></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default function BookingPage() { return <Suspense><BookingForm /></Suspense>; }
