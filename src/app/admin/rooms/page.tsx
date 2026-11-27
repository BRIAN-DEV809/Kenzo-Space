"use client";
import { useState, useEffect } from "react";
import { Building2, Plus, Pencil, Trash2, Check, X, AlertCircle } from "lucide-react";
type Room = { id:number; name:string; type:string; description:string; capacity:number; pricePerHour:string; pricePerDay:string; imageUrl:string; amenities:string[]; location:string; isAvailable:boolean; };
const ROOM_TYPES = ["hot_desk","private_office","meeting_room","event_space"];
const emptyRoom = { name:"", type:"hot_desk", description:"", capacity:1, pricePerHour:"", pricePerDay:"", imageUrl:"", amenities:[] as string[], location:"", isAvailable:true };
export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Room|null>(null);
  const [form, setForm] = useState({...emptyRoom});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [amenityInput, setAmenityInput] = useState("");
  async function load() { setLoading(true); const res=await fetch("/api/rooms"); if(res.ok){const d=await res.json();setRooms(d.rooms||[]);} setLoading(false); }
  useEffect(()=>{load();},[]);
  function openAdd(){setForm({...emptyRoom});setEditing(null);setShowForm(true);setError("");}
  function openEdit(r:Room){setForm({name:r.name,type:r.type,description:r.description||"",capacity:r.capacity,pricePerHour:r.pricePerHour,pricePerDay:r.pricePerDay||"",imageUrl:r.imageUrl||"",amenities:r.amenities||[],location:r.location||"",isAvailable:r.isAvailable});setEditing(r);setShowForm(true);setError("");}
  async function handleSave(e:React.FormEvent){e.preventDefault();setSaving(true);setError("");const url=editing?`/api/rooms/${editing.id}`:"/api/rooms";const method=editing?"PATCH":"POST";const res=await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});const data=await res.json();if(!res.ok){setError(data.error||"Failed to save");setSaving(false);return;}setShowForm(false);load();setSaving(false);}
  async function handleDelete(id:number){if(!confirm("Delete this room?"))return;await fetch(`/api/rooms/${id}`,{method:"DELETE"});load();}
  async function toggleAvailability(r:Room){await fetch(`/api/rooms/${r.id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({isAvailable:!r.isAvailable})});load();}
  function addAmenity(){if(amenityInput.trim()){setForm(f=>({...f,amenities:[...f.amenities,amenityInput.trim()]}));setAmenityInput("");}}
  function removeAmenity(a:string){setForm(f=>({...f,amenities:f.amenities.filter(x=>x!==a)}));}
  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-slate-900">Rooms & Spaces</h1><p className="text-slate-500 text-sm mt-0.5">Manage available workspaces</p></div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600"><Plus className="w-4 h-4"/>Add Room</button>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4"><h2 className="text-lg font-semibold">{editing?"Edit Room":"Add Room"}</h2><button onClick={()=>setShowForm(false)}><X className="w-5 h-5 text-slate-400"/></button></div>
            {error&&<div className="mb-4 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm"><AlertCircle className="w-4 h-4"/>{error}</div>}
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Room Name</label><input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Type</label><select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">{ROOM_TYPES.map(t=><option key={t} value={t}>{t.replace(/_/g," ")}</option>)}</select></div>
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Capacity</label><input type="number" min={1} value={form.capacity} onChange={e=>setForm(f=>({...f,capacity:+e.target.value}))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Price / Hour (KES)</label><input type="number" value={form.pricePerHour} onChange={e=>setForm(f=>({...f,pricePerHour:e.target.value}))} required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div><label className="block text-xs font-medium text-slate-600 mb-1">Price / Day (KES)</label><input type="number" value={form.pricePerDay} onChange={e=>setForm(f=>({...f,pricePerDay:e.target.value}))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Location</label><input value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div className="col-span-2"><label className="block text-xs font-medium text-slate-600 mb-1">Image URL</label><input value={form.imageUrl} onChange={e=>setForm(f=>({...f,imageUrl:e.target.value}))} placeholder="https://..." className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/></div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Amenities</label>
                  <div className="flex gap-2 mb-2"><input value={amenityInput} onChange={e=>setAmenityInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(e.preventDefault(),addAmenity())} placeholder="e.g. WiFi" className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"/><button type="button" onClick={addAmenity} className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200"><Plus className="w-4 h-4"/></button></div>
                  <div className="flex flex-wrap gap-1.5">{form.amenities.map(a=><span key={a} className="flex items-center gap-1 bg-teal-50 text-teal-700 px-2 py-1 rounded-full text-xs">{a}<button type="button" onClick={()=>removeAmenity(a)}><X className="w-3 h-3"/></button></span>)}</div>
                </div>
                <div className="col-span-2 flex items-center gap-2"><input type="checkbox" id="avail" checked={form.isAvailable} onChange={e=>setForm(f=>({...f,isAvailable:e.target.checked}))} className="rounded"/><label htmlFor="avail" className="text-sm text-slate-700">Available for booking</label></div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowForm(false)} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-teal-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-teal-600 disabled:opacity-60">{saving?"Saving...":"Save Room"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {loading?<div className="text-center py-16 text-slate-400">Loading rooms...</div>:(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map(r=>(
            <div key={r.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="h-36 bg-slate-100 relative">
                {r.imageUrl?<img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover"/>:<Building2 className="w-10 h-10 text-slate-300 absolute inset-0 m-auto"/>}
                <span className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full font-medium ${r.isAvailable?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`}>{r.isAvailable?"Available":"Unavailable"}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1"><h3 className="font-semibold text-slate-900 text-sm">{r.name}</h3><span className="text-xs text-slate-500 capitalize">{r.type.replace(/_/g," ")}</span></div>
                <p className="text-xs text-slate-500 mb-2">{r.location}</p>
                <div className="flex items-center justify-between mb-3"><span className="text-sm font-medium text-teal-600">KES {Number(r.pricePerHour).toLocaleString()}/hr</span><span className="text-xs text-slate-400">{r.capacity} pax</span></div>
                <div className="flex gap-2">
                  <button onClick={()=>toggleAvailability(r)} className="flex-1 text-xs border border-slate-200 py-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1">{r.isAvailable?<><X className="w-3 h-3"/>Disable</>:<><Check className="w-3 h-3"/>Enable</>}</button>
                  <button onClick={()=>openEdit(r)} className="p-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500"><Pencil className="w-3.5 h-3.5"/></button>
                  <button onClick={()=>handleDelete(r.id)} className="p-1.5 border border-red-100 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5"/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
