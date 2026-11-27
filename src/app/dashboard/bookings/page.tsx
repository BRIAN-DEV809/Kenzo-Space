"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, XCircle, CreditCard, AlertCircle, CheckCircle } from "lucide-react";
import MpesaPayModal from "@/components/MpesaPayModal";

type Booking = {
  id:number; startDate:string; endDate:string; totalAmount:string; status:string;
  guestCount:number; notes:string; createdAt:string;
  room?:{name:string;type:string}; package?:{name:string};
};

const STATUS_STYLES: Record<string,string> = {
  pending:"bg-yellow-100 text-yellow-700", confirmed:"bg-green-100 text-green-700",
  cancelled:"bg-red-100 text-red-700", completed:"bg-slate-100 text-slate-500",
};

function BookingsList() {
  const searchParams = useSearchParams();
  const justBooked = searchParams.get("booked");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [payModal, setPayModal] = useState<{bookingId:number;amount:number}|null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/bookings");
    if (res.ok) { const d = await res.json(); setBookings(d.bookings||[]); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function cancelBooking(id: number) {
    if (!confirm("Cancel this booking?")) return;
    await fetch(`/api/bookings/${id}`, { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({status:"cancelled"}) });
    load();
  }

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
        <p className="text-slate-500 text-sm mt-0.5">All your space reservations</p>
      </div>

      {justBooked && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
          <CheckCircle className="w-4 h-4" />Booking #{justBooked} created successfully. Pay now to confirm.
        </div>
      )}

      {loading ? <div className="text-center py-16 text-slate-400">Loading...</div> : bookings.length === 0 ? (
        <div className="text-center py-16">
          <Calendar className="w-10 h-10 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-500">No bookings yet</p>
          <a href="/booking" className="text-teal-600 text-sm font-medium mt-2 inline-block">Book a space</a>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map(b=>(
            <div key={b.id} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-slate-900">{b.room?.name||b.package?.name||`Booking #${b.id}`}</div>
                  <div className="text-xs text-slate-400 mt-0.5 capitalize">{(b.room?.type||"package").replace(/_/g," ")}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${STATUS_STYLES[b.status]||"bg-slate-100 text-slate-500"}`}>{b.status}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(b.startDate).toLocaleDateString("en-KE")}</span>
                <span>to</span>
                <span>{new Date(b.endDate).toLocaleDateString("en-KE")}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">KES {Number(b.totalAmount).toLocaleString()}</span>
                <div className="flex gap-2">
                  {b.status==="pending"&&(
                    <>
                      <button onClick={()=>setPayModal({bookingId:b.id,amount:Number(b.totalAmount)})}
                        className="flex items-center gap-1.5 bg-teal-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-teal-600">
                        <CreditCard className="w-3.5 h-3.5" />Pay Now
                      </button>
                      <button onClick={()=>cancelBooking(b.id)}
                        className="flex items-center gap-1.5 border border-red-200 text-red-500 px-3 py-1.5 rounded-lg text-sm hover:bg-red-50">
                        <XCircle className="w-3.5 h-3.5" />Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {payModal && (
        <MpesaPayModal
          bookingId={payModal.bookingId}
          amount={payModal.amount}
          onClose={() => setPayModal(null)}
          onSuccess={() => { setPayModal(null); load(); }}
        />
      )}
    </div>
  );
}

export default function DashboardBookingsPage() {
  return <Suspense><BookingsList /></Suspense>;
}
