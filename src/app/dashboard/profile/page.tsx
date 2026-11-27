"use client";
import { useState, useEffect } from "react";
import { User, Mail, Phone, Lock, Save, AlertCircle, CheckCircle } from "lucide-react";
type Profile = { name:string; email:string; phone:string; role:string; createdAt:string; };
export default function DashboardProfilePage() {
  const [profile, setProfile] = useState<Profile|null>(null);
  const [form, setForm] = useState({ name:"", phone:"" });
  const [pwForm, setPwForm] = useState({ currentPassword:"", newPassword:"", confirmPassword:"" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [msg, setMsg] = useState<{type:"success"|"error";text:string}|null>(null);
  const [pwMsg, setPwMsg] = useState<{type:"success"|"error";text:string}|null>(null);
  useEffect(() => {
    fetch("/api/auth/me").then(r=>r.json()).then(d=>{ if(d.user){setProfile(d.user);setForm({name:d.user.name||"",phone:d.user.phone||""});} setLoading(false); }).catch(()=>setLoading(false));
  }, []);
  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setMsg(null);
    const res = await fetch("/api/auth/profile", { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form) });
    const data = await res.json();
    if (res.ok) { setProfile(p=>p?{...p,...form}:null); setMsg({type:"success",text:"Profile updated successfully"}); }
    else setMsg({type:"error",text:data.error||"Failed to update"});
    setSaving(false);
  }
  async function handleChangePw(e: React.FormEvent) {
    e.preventDefault(); setPwMsg(null);
    if (pwForm.newPassword !== pwForm.confirmPassword) { setPwMsg({type:"error",text:"Passwords do not match"}); return; }
    if (pwForm.newPassword.length < 8) { setPwMsg({type:"error",text:"Password must be at least 8 characters"}); return; }
    setChangingPw(true);
    const res = await fetch("/api/auth/change-password", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({currentPassword:pwForm.currentPassword,newPassword:pwForm.newPassword}) });
    const data = await res.json();
    if (res.ok) { setPwMsg({type:"success",text:"Password changed successfully"}); setPwForm({currentPassword:"",newPassword:"",confirmPassword:""}); }
    else setPwMsg({type:"error",text:data.error||"Failed to change password"});
    setChangingPw(false);
  }
  if (loading) return <div className="p-6 text-slate-400">Loading...</div>;
  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6"><h1 className="text-2xl font-bold text-slate-900">My Profile</h1><p className="text-slate-500 text-sm mt-0.5">Manage your account details</p></div>
      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-5">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center"><User className="w-7 h-7 text-teal-600" /></div>
          <div><div className="font-semibold text-slate-900 text-lg">{profile?.name}</div><div className="text-sm text-slate-500">{profile?.email}</div><div className="text-xs text-teal-600 capitalize mt-0.5">{profile?.role}</div></div>
        </div>
        {msg && <div className={`mb-4 flex items-center gap-2 px-3 py-2 rounded-lg text-sm border ${msg.type==="success"?"bg-green-50 text-green-700 border-green-200":"bg-red-50 text-red-600 border-red-200"}`}>{msg.type==="success"?<CheckCircle className="w-4 h-4"/>:<AlertCircle className="w-4 h-4"/>}{msg.text}</div>}
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5"/>Full Name</span></label><input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5"/>Email</span></label><input value={profile?.email||""} disabled className="w-full border border-slate-100 bg-slate-50 rounded-lg px-3 py-2.5 text-sm text-slate-400 cursor-not-allowed"/></div>
          <div><label className="block text-sm font-medium text-slate-700 mb-1.5"><span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5"/>Phone</span></label><input value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="e.g. 0712345678" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
          <button type="submit" disabled={saving} className="w-full flex items-center justify-center gap-2 bg-teal-500 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-teal-600 disabled:opacity-60"><Save className="w-4 h-4"/>{saving?"Saving...":"Save Changes"}</button>
        </form>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Lock className="w-4 h-4"/>Change Password</h2>
        {pwMsg && <div className={`mb-4 flex items-center gap-2 px-3 py-2 rounded-lg text-sm border ${pwMsg.type==="success"?"bg-green-50 text-green-700 border-green-200":"bg-red-50 text-red-600 border-red-200"}`}>{pwMsg.type==="success"?<CheckCircle className="w-4 h-4"/>:<AlertCircle className="w-4 h-4"/>}{pwMsg.text}</div>}
        <form onSubmit={handleChangePw} className="space-y-4">
          {[{label:"Current Password",key:"currentPassword" as const},{label:"New Password",key:"newPassword" as const},{label:"Confirm New Password",key:"confirmPassword" as const}].map(({label,key})=>(
            <div key={key}><label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label><input type="password" value={pwForm[key]} onChange={e=>setPwForm(f=>({...f,[key]:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
          ))}
          <button type="submit" disabled={changingPw} className="w-full flex items-center justify-center gap-2 border border-slate-200 text-slate-700 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 disabled:opacity-60"><Lock className="w-4 h-4"/>{changingPw?"Updating...":"Update Password"}</button>
        </form>
      </div>
    </div>
  );
}
