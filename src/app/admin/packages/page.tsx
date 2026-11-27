"use client";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Star, X, AlertCircle } from "lucide-react";
type Pkg = { id:number; name:string; description:string; price:string; billingCycle:string; features:string[]; isPopular:boolean; isActive:boolean; };
const emptyPkg = { name:"", description:"", price:"", billingCycle:"monthly", features:[] as string[], isPopular:false, isActive:true };
export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Pkg[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Pkg|null>(null);
  const [form, setForm] = useState({...emptyPkg});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [featureInput, setFeatureInput] = useState("");
  async function load(){setLoading(true);const res=await fetch("/api/packages");if(res.ok){const d=await res.json();setPackages(d.packages||[]);}setLoading(false);}
  useEffect(()=>{load();},[]);
  function openAdd(){setForm({...emptyPkg});setEditing(null);setShowForm(true);setError("");}
  function openEdit(p:Pkg){setForm({name:p.name,description:p.description||"",price:p.price,billingCycle:p.billingCycle,features:p.features||[],isPopular:p.isPopular,isActive:p.isActive});setEditing(p);setShowForm(true);setError("");}
  async function handleSave(e:React.FormEvent){e.preventDefault();setSaving(true);setError("");const url=editing?`/api/packages/${editing.id}`:"/api/packages";const method=editing?"PATCH":"POST";const res=await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});const data=await res.json();if(!res.ok){setError(data.error||"Failed to save");setSaving(false);return;}setShowForm(false);load();setSaving(false);}
  async function handleDelete(id:number){if(!confirm("Delete this package?"))return;await fetch(`/api/packages/${id}`,{method:"DELETE"});load();}
  function addFeature(){if(featureInput.trim()){setForm(f=>({...f,features:[...f.features,featureInput.trim()]}));setFeatureInput("");}}
  function removeFeature(ft:string){setForm(f=>({...f,features:f.features.filter(x=>x!==ft)}));}
  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-slate-900">Packages</h1><p className="text-slate-500 text-sm mt-0.5">Manage membership packages</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600"><Plus className="w-4 h-4"/>Add Package</button>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4"><h2 className="text-lg font-semibold">{editing?"Edit Package":"Add Package"}</h2><button onClick={()=>setShowForm(false)}><X className="w-5 h-5 text-slate-400"/></button></div>
            {error&&<div className="mb-4 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm"><AlertCircle className="w-4 h-4"/>{error}</div>}
            <form onSubmit={handleSave} className="space-y-4">
              <div><label className="block text-xs font-medium text-slate-600 mb-1">Package Name</label><input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Price (KES)</label><input type="number" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Billing Cycle</label><select value={form.billingCycle} onChange={e=>setForm(f=>({...f,billingCycle:e.target.value}))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="annually">Annually</option></select></div>
              </div>
              <div><label className="block text-xs font-medium text-slate-600 mb-1">Description</label><textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} rows={2} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"/></div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Features</label>
                <div className="flex gap-2 mb-2"><input value={featureInput} onChange={e=>setFeatureInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(e.preventDefault(),addFeature())} placeholder="e.g. 24/7 Access" className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/><button type="button" onClick={addFeature} className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200"><Plus className="w-4 h-4"/></button></div>
                <div className="flex flex-col gap-1">{form.features.map(ft=><div key={ft} className="flex items-center justify-between bg-slate-50 px-3 py-1.5 rounded-lg text-sm"><span className="text-slate-700">{ft}</span><button type="button" onClick={()=>removeFeature(ft)}><X className="w-3.5 h-3.5 text-slate-400"/></button></div>)}</div>
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="checkbox" checked={form.isPopular} onChange={e=>setForm(f=>({...f,isPopular:e.target.checked}))} className="rounded"/>Popular</label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="checkbox" checked={form.isActive} onChange={e=>setForm(f=>({...f,isActive:e.target.checked}))} className="rounded"/>Active</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowForm(false)} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-teal-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-teal-600 disabled:opacity-60">{saving?"Saving...":"Save Package"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {loading?<div className="text-center py-16 text-slate-400">Loading packages...</div>:(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map(p=>(
            <div key={p.id} className={`bg-white border rounded-xl p-5 relative ${p.isPopular?"border-teal-400 shadow-lg shadow-teal-50":"border-slate-200"}`}>
              {p.isPopular&&<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1"><Star className="w-3 h-3"/>Popular</div>}
              <div className="mb-3">
                <div className="flex items-center justify-between"><h3 className="font-semibold text-slate-900">{p.name}</h3><span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive?"bg-green-100 text-green-700":"bg-slate-100 text-slate-500"}`}>{p.isActive?"Active":"Inactive"}</span></div>
                <p className="text-slate-500 text-xs mt-1">{p.description}</p>
              </div>
              <div className="text-2xl font-bold text-teal-600 mb-1">KES {Number(p.price).toLocaleString()}</div>
              <div className="text-xs text-slate-400 mb-4 capitalize">per {p.billingCycle}</div>
              <ul className="space-y-1 mb-4">{(p.features||[]).slice(0,4).map(ft=><li key={ft} className="text-xs text-slate-600 flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-teal-400 shrink-0"/>{ft}</li>)}</ul>
              <div className="flex gap-2">
                <button onClick={()=>openEdit(p)} className="flex-1 flex items-center justify-center gap-1 border border-slate-200 text-slate-600 py-1.5 rounded-lg text-xs hover:bg-slate-50"><Pencil className="w-3 h-3"/>Edit</button>
                <button onClick={()=>handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1 border border-red-100 text-red-500 py-1.5 rounded-lg text-xs hover:bg-red-50"><Trash2 className="w-3 h-3"/>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
