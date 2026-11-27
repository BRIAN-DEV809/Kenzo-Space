"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Phone, Lock, UserPlus, AlertCircle, Building2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const update = (k: string, v: string) => setForm(f=>({...f,[k]:v}));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ name:form.name, email:form.email, phone:form.phone, password:form.password }) });
      const data = await res.json();
      if (!res.ok) { setError(data.error||"Signup failed"); return; }
      router.push("/dashboard");
    } catch { setError("Network error. Try again."); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center"><Building2 className="w-5 h-5 text-white" /></div>
            <span className="text-xl font-bold text-slate-900">Kenzo<span className="text-teal-500">Space</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Create an account</h1>
          <p className="text-slate-500 text-sm mt-1">Join KenzoSpace today</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          {error && <div className="mb-5 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm"><AlertCircle className="w-4 h-4 shrink-0" />{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { key:"name", label:"Full Name", type:"text", icon:User, autocomplete:"name" },
              { key:"email", label:"Email", type:"email", icon:Mail, autocomplete:"email" },
              { key:"phone", label:"Phone (optional)", type:"tel", icon:Phone, autocomplete:"tel" },
              { key:"password", label:"Password", type:"password", icon:Lock, autocomplete:"new-password" },
              { key:"confirm", label:"Confirm Password", type:"password", icon:Lock, autocomplete:"new-password" },
            ].map(({key,label,type,icon:Icon,autocomplete})=>(
              <div key={key}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1.5"><Icon className="w-3.5 h-3.5" />{label}</span></label>
                <input type={type} value={(form as Record<string,string>)[key]} onChange={e=>update(key,e.target.value)} required={key!=="phone"} autoComplete={autocomplete}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
            ))}
            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-60">
              <UserPlus className="w-4 h-4" />{loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
          <p className="text-center text-sm text-slate-500 mt-5">
            Already have an account? <Link href="/login" className="text-teal-600 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
