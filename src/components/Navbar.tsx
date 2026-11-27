"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, Building2, LogIn, LogOut, User, LayoutDashboard, Shield, Calendar } from "lucide-react";
type SessionUser = { name: string; email: string; role: "admin" | "client" };
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    fetch("/api/auth/me").then(r=>r.json()).then(d=>{setUser(d.user||null);}).catch(()=>setUser(null)).finally(()=>setLoading(false));
  }, [pathname]);
  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null); router.push("/"); router.refresh();
  }
  const links = [{href:"/",label:"Home"},{href:"/#spaces",label:"Spaces"},{href:"/#packages",label:"Packages"},{href:"/#about",label:"About"},{href:"/#contact",label:"Contact"}];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center"><Building2 className="w-4 h-4 text-white" /></div>
            <span className="text-lg font-bold text-slate-900">Kenzo<span className="text-teal-500">Space</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {links.map(l=><Link key={l.href} href={l.href} className="text-sm text-slate-600 hover:text-teal-500 transition-colors font-medium">{l.label}</Link>)}
          </div>
          <div className="hidden md:flex items-center gap-3">
            {loading ? <div className="w-24 h-9 bg-slate-100 rounded-lg animate-pulse" /> : user ? (
              <div className="flex items-center gap-2">
                <Link href={user.role==="admin"?"/admin":"/dashboard"} className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-teal-500 font-medium px-3 py-2 rounded-lg hover:bg-slate-50">
                  {user.role==="admin"?<Shield className="w-4 h-4"/>:<User className="w-4 h-4"/>}{user.name.split(" ")[0]}
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-500 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"><LogOut className="w-4 h-4"/>Logout</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-teal-500 font-medium px-3 py-2 rounded-lg hover:bg-slate-50"><LogIn className="w-4 h-4"/>Login</Link>
                <Link href="/booking" className="flex items-center gap-1.5 bg-teal-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors"><Calendar className="w-4 h-4"/>Book Now</Link>
              </div>
            )}
          </div>
          <button onClick={()=>setOpen(o=>!o)} className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
            {open?<X className="w-5 h-5"/>:<Menu className="w-5 h-5"/>}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1">
          {links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-600 hover:text-teal-500 hover:bg-slate-50 rounded-lg font-medium">{l.label}</Link>)}
          <div className="pt-2 border-t border-slate-100 mt-2">
            {user ? (
              <>
                <Link href={user.role==="admin"?"/admin":"/dashboard"} onClick={()=>setOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">
                  {user.role==="admin"?<Shield className="w-4 h-4 text-teal-500"/>:<LayoutDashboard className="w-4 h-4 text-teal-500"/>}{user.role==="admin"?"Admin Panel":"Dashboard"}
                </Link>
                <button onClick={()=>{setOpen(false);handleLogout();}} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg"><LogOut className="w-4 h-4"/>Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={()=>setOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"><LogIn className="w-4 h-4 text-teal-500"/>Login</Link>
                <Link href="/booking" onClick={()=>setOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-teal-500 font-medium hover:bg-teal-50 rounded-lg"><Calendar className="w-4 h-4"/>Book Now</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
