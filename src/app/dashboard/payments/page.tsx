"use client";
import { useState, useEffect } from "react";
import { CreditCard, CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react";

type Payment = { id:number; amount:string; status:string; mpesaReceiptNumber:string; mpesaPhone:string; paidAt:string; createdAt:string; };
const STATUS_STYLES: Record<string,string> = { paid:"bg-green-100 text-green-700", failed:"bg-red-100 text-red-700", pending:"bg-yellow-100 text-yellow-700", refunded:"bg-slate-100 text-slate-500" };
const STATUS_ICONS: Record<string,React.ReactNode> = { paid:<CheckCircle className="w-3.5 h-3.5" />, failed:<XCircle className="w-3.5 h-3.5" />, pending:<Clock className="w-3.5 h-3.5" />, refunded:<RefreshCw className="w-3.5 h-3.5" /> };

export default function DashboardPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetch("/api/payments/my").then(r=>r.json()).then(d=>{ setPayments(d.payments||[]); setLoading(false); }).catch(()=>setLoading(false)); }, []);
  const totalPaid = payments.filter(p=>p.status==="paid").reduce((s,p)=>s+Number(p.amount),0);
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6"><h1 className="text-2xl font-bold text-slate-900">Payment History</h1><p className="text-slate-500 text-sm mt-0.5">Your M-Pesa transactions</p></div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-4"><CreditCard className="w-5 h-5 text-teal-500 mb-2" /><div className="text-xl font-bold text-teal-600">KES {totalPaid.toLocaleString()}</div><div className="text-xs text-slate-400 mt-0.5">Total Paid</div></div>
        <div className="bg-white border border-slate-200 rounded-xl p-4"><CheckCircle className="w-5 h-5 text-green-500 mb-2" /><div className="text-xl font-bold text-slate-900">{payments.filter(p=>p.status==="paid").length}</div><div className="text-xs text-slate-400 mt-0.5">Successful</div></div>
        <div className="bg-white border border-slate-200 rounded-xl p-4"><Clock className="w-5 h-5 text-yellow-500 mb-2" /><div className="text-xl font-bold text-slate-900">{payments.filter(p=>p.status==="pending").length}</div><div className="text-xs text-slate-400 mt-0.5">Pending</div></div>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">Transactions</h2></div>
        {loading ? <div className="text-center py-16 text-slate-400">Loading...</div> : payments.length === 0 ? (
          <div className="text-center py-16"><CreditCard className="w-10 h-10 text-slate-200 mx-auto mb-3" /><p className="text-slate-500">No payments yet</p></div>
        ) : (
          <div className="divide-y divide-slate-100">
            {payments.map(p=>(
              <div key={p.id} className="flex items-center justify-between px-4 py-3">
                <div><div className="font-medium text-slate-900 text-sm">KES {Number(p.amount).toLocaleString()}</div><div className="text-xs text-slate-400 mt-0.5">{p.mpesaReceiptNumber ? <span className="font-mono">{p.mpesaReceiptNumber}</span> : "No receipt"}</div></div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[p.status]||"bg-slate-100 text-slate-500"}`}>{STATUS_ICONS[p.status]}{p.status}</span>
                  <span className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
