"use client";
import { useState, useEffect } from "react";
import { CreditCard, Search, CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react";
type Payment = { id:number; amount:string; status:string; mpesaCheckoutId:string; mpesaReceiptNumber:string; mpesaPhone:string; paidAt:string; createdAt:string; user?:{name:string;email:string}; };
const STATUS_STYLES: Record<string,string> = { paid:"bg-green-100 text-green-700", failed:"bg-red-100 text-red-700", pending:"bg-yellow-100 text-yellow-700", refunded:"bg-slate-100 text-slate-500" };
const STATUS_ICONS: Record<string,React.ReactNode> = { paid:<CheckCircle className="w-3.5 h-3.5"/>, failed:<XCircle className="w-3.5 h-3.5"/>, pending:<Clock className="w-3.5 h-3.5"/>, refunded:<RefreshCw className="w-3.5 h-3.5"/> };
export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [filtered, setFiltered] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stats, setStats] = useState({total:0,paid:0,pending:0,failed:0});
  async function load(){setLoading(true);const res=await fetch("/api/admin/payments");if(res.ok){const d=await res.json();const list=d.payments||[];setPayments(list);setFiltered(list);const paid=list.filter((p:Payment)=>p.status==="paid").reduce((s:number,p:Payment)=>s+Number(p.amount),0);setStats({total:list.length,paid,pending:list.filter((p:Payment)=>p.status==="pending").length,failed:list.filter((p:Payment)=>p.status==="failed").length});}setLoading(false);}
  useEffect(()=>{load();},[]);
  useEffect(()=>{let list=payments;if(statusFilter!=="all")list=list.filter(p=>p.status===statusFilter);if(search)list=list.filter(p=>p.user?.name?.toLowerCase().includes(search.toLowerCase())||p.mpesaReceiptNumber?.includes(search)||p.mpesaPhone?.includes(search));setFiltered(list);},[search,statusFilter,payments]);
  return (
    <div className="p-6 max-w-6xl">
      <div className="mb-6"><h1 className="text-2xl font-bold text-slate-900">Payments</h1><p className="text-slate-500 text-sm mt-0.5">M-Pesa transaction history</p></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[{label:"Total Revenue",value:`KES ${stats.paid.toLocaleString()}`,color:"text-teal-600"},{label:"Transactions",value:stats.total,color:"text-slate-900"},{label:"Pending",value:stats.pending,color:"text-yellow-600"},{label:"Failed",value:stats.failed,color:"text-red-600"}].map(s=>(
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4"><div className={`text-xl font-bold ${s.color}`}>{s.value}</div><div className="text-xs text-slate-400 mt-0.5">{s.label}</div></div>
        ))}
      </div>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, phone, receipt..." className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"><option value="all">All Status</option><option value="paid">Paid</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option></select>
        </div>
        {loading?<div className="text-center py-16 text-slate-400">Loading payments...</div>:filtered.length===0?<div className="text-center py-16 text-slate-400">No payments found</div>:(
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase"><tr><th className="text-left px-4 py-3">Client</th><th className="text-left px-4 py-3">Amount</th><th className="text-left px-4 py-3">Status</th><th className="text-left px-4 py-3">Phone</th><th className="text-left px-4 py-3">Receipt</th><th className="text-left px-4 py-3">Date</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(p=>(
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3"><div className="font-medium text-slate-900">{p.user?.name||"Unknown"}</div><div className="text-xs text-slate-400">{p.user?.email}</div></td>
                    <td className="px-4 py-3 font-semibold text-slate-900">KES {Number(p.amount).toLocaleString()}</td>
                    <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[p.status]||"bg-slate-100 text-slate-500"}`}>{STATUS_ICONS[p.status]}{p.status}</span></td>
                    <td className="px-4 py-3 text-slate-600">{p.mpesaPhone||"—"}</td>
                    <td className="px-4 py-3 text-slate-600 font-mono text-xs">{p.mpesaReceiptNumber||"—"}</td>
                    <td className="px-4 py-3 text-slate-500">{new Date(p.createdAt).toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})}</td>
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
