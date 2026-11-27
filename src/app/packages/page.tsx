import Image from "next/image";
import Link from "next/link";
import { Users, Maximize2, Check } from "lucide-react";
import { IMAGES } from "@/lib/images";

export const metadata = { title: "Packages – Kenzo Space" };
export const dynamic = "force-dynamic";

const FALLBACK_PACKAGES = [
  { id:1, name:"Hot Desk", price:"5000", billingCycle:"monthly", description:"Flexible open-plan seating. Great for freelancers.", features:["Flexible seating","High-speed WiFi","Coffee & tea","Locker access"], imageUrl: IMAGES.suites[0], isPopular:false },
  { id:2, name:"Dedicated Desk", price:"12000", billingCycle:"monthly", description:"Your own reserved desk, 24/7 access.", features:["Reserved desk","Storage cabinet","Mail handling","24/7 access"], imageUrl: IMAGES.suites[1], isPopular:true },
  { id:3, name:"Private Office", price:"30000", billingCycle:"monthly", description:"Private lockable office for small teams.", features:["Private lockable office","Custom branding","Meeting room credits","Priority support"], imageUrl: IMAGES.suites[2], isPopular:false },
  { id:4, name:"Team Suite", price:"65000", billingCycle:"monthly", description:"Suite of offices for growing teams.", features:["Suite of offices","Dedicated receptionist","Unlimited meeting rooms","IT setup included"], imageUrl: IMAGES.suites[3], isPopular:false },
  { id:5, name:"Executive Floor", price:"120000", billingCycle:"monthly", description:"Full floor for large executive teams.", features:["Full executive floor","Personal concierge","Client lounge access","Legal & finance perks"], imageUrl: IMAGES.suites[4], isPopular:false },
  { id:6, name:"Enterprise Campus", price:"0", billingCycle:"monthly", description:"Custom campus solution for enterprises.", features:["Multi-floor campus","Dedicated infrastructure","White-label options","SLA guarantees"], imageUrl: IMAGES.suites[5], isPopular:false },
];

async function getPackages() {
  try {
    const { db } = await import("@/lib/db");
    const { packages } = await import("@/lib/db/schema");
    const { eq } = await import("drizzle-orm");
    const rows = await db.select().from(packages).where(eq(packages.isActive, true));
    if (rows.length > 0) return rows.map(p => ({ ...p, imageUrl: p.imageUrl || IMAGES.suites[0] }));
  } catch { /* DB not ready yet, use fallback */ }
  return FALLBACK_PACKAGES;
}

export default async function PackagesPage() {
  const packages = await getPackages();
  return (
    <main>
      <section className="relative py-28 overflow-hidden bg-slate-900">
        <Image src={IMAGES.hero} alt="Packages header" fill className="object-cover opacity-25" sizes="100vw" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-teal-500/30 mb-5">Pricing</span>
          <h1 className="text-5xl font-black text-white mb-5">Plans for Every Team</h1>
          <p className="text-slate-300 text-lg">Transparent pricing, no hidden fees. Scale up or down any time.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div key={pkg.id} className={`relative rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${pkg.isPopular ? "border-teal-400 shadow-lg shadow-teal-100" : "border-slate-200"}`}>
                {pkg.isPopular && <div className="absolute top-4 right-4 z-20 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
                <div className="relative h-48">
                  <Image src={typeof pkg.imageUrl === "string" ? pkg.imageUrl : IMAGES.suites[i % IMAGES.suites.length]} alt={pkg.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="text-white font-black text-2xl">
                      {Number(pkg.price) === 0 ? "Custom" : `KES ${Number(pkg.price).toLocaleString()}`}
                      <span className="text-sm font-medium text-slate-300">/{pkg.billingCycle === "monthly" ? "mo" : pkg.billingCycle}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-slate-900 font-black text-xl mb-1">{pkg.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{pkg.description}</p>
                  <ul className="space-y-2.5 mb-6">
                    {(pkg.features || []).map((f: string) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-teal-500 flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/booking?package=${encodeURIComponent(pkg.name)}`} className={`block text-center py-3 rounded-xl font-bold text-sm transition-colors ${pkg.isPopular ? "bg-teal-500 hover:bg-teal-600 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`}>
                    {Number(pkg.price) === 0 ? "Contact Us" : "Book This Package"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
