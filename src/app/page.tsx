import Image from "next/image";
import Link from "next/link";
import { Zap, Users, Coffee, Globe, Shield, TrendingUp } from "lucide-react";
import { IMAGES } from "@/lib/images";

const stats = [
  { value: "500+", label: "Active Members" },
  { value: "12", label: "Locations" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Access" },
];

const features = [
  { icon: Zap, title: "High-Speed Internet", desc: "Dedicated gigabit fiber with guaranteed uptime SLA for mission-critical work." },
  { icon: Users, title: "Private Meeting Rooms", desc: "Fully-equipped boardrooms with video conferencing and whiteboard walls." },
  { icon: Coffee, title: "Premium Amenities", desc: "Artisan coffee bar, standing desks, ergonomic chairs and wellness zones." },
  { icon: Globe, title: "Global Network", desc: "Access any Kenzo location worldwide with a single membership card." },
  { icon: Shield, title: "Secure & Private", desc: "Biometric access, private lockers and enterprise-grade network security." },
  { icon: TrendingUp, title: "Growth Programs", desc: "Monthly workshops, mentorship and exclusive member networking events." },
];

const staticPackages = [
  { name: "Hot Desk", price: "KES 5,000", period: "/mo", desc: "Flexible seating in our open co-working floor.", image: IMAGES.suites[0] },
  { name: "Dedicated Desk", price: "KES 12,000", period: "/mo", desc: "Your own reserved desk, available 24/7.", image: IMAGES.suites[1], popular: true },
  { name: "Private Office", price: "KES 30,000", period: "/mo", desc: "Lockable private office for 2–4 people.", image: IMAGES.suites[2] },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section id="home" className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <Image src={IMAGES.hero} alt="Kenzo Space modern co-working office" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-teal-500/30 mb-6">
              Premium Co-Working Spaces
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Work Smarter.<br /><span className="text-teal-400">Live Better.</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-xl">
              Kenzo Space transforms how you work. Inspiring environments, world-class amenities, and a vibrant community.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/booking" className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-teal-500/30 text-sm">Book a Tour</Link>
              <Link href="/packages" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur border border-white/20 text-sm">View Packages</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-teal-600 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-black text-white">{s.value}</div>
                <div className="text-teal-100 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="spaces" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Why Professionals Choose Kenzo</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Every detail is designed to help you focus, collaborate, and thrive.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="group p-6 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-all duration-300">
                  <div className="w-12 h-12 bg-teal-50 group-hover:bg-teal-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages preview */}
      <section id="packages" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Our Packages</h2>
            <p className="text-slate-500 max-w-lg mx-auto">Flexible plans for freelancers, teams, and enterprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {staticPackages.map((pkg) => (
              <div key={pkg.name} className={`relative rounded-2xl overflow-hidden border transition-all hover:shadow-xl hover:-translate-y-1 duration-300 bg-white ${pkg.popular ? "border-teal-400 shadow-lg" : "border-slate-200"}`}>
                {pkg.popular && <div className="absolute top-4 right-4 z-20 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
                <div className="relative h-44">
                  <Image src={pkg.image} alt={pkg.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white font-black text-xl">{pkg.price}<span className="text-sm font-normal text-slate-300">{pkg.period}</span></div>
                </div>
                <div className="p-5">
                  <h3 className="font-black text-slate-900 text-lg mb-1">{pkg.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{pkg.desc}</p>
                  <Link href={`/booking?suite=${encodeURIComponent(pkg.name)}`} className={`block text-center py-2.5 rounded-xl font-bold text-sm transition-colors ${pkg.popular ? "bg-teal-500 hover:bg-teal-600 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`}>
                    Book This Space
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/packages" className="inline-block px-8 py-3 border-2 border-teal-500 text-teal-600 font-bold rounded-xl hover:bg-teal-50 transition-colors text-sm">
              See All Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Our Spaces</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Thoughtfully designed environments that inspire creativity and productivity.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {IMAGES.gallery.map((src, i) => (
              <div key={i} className={`relative rounded-2xl overflow-hidden ${i === 0 ? "col-span-2 h-80 md:aspect-square" : "aspect-square"}`}>
                <Image src={src} alt={`Kenzo Space gallery ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="relative py-28 overflow-hidden">
        <Image src={IMAGES.heroBg} alt="CTA background" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/90 to-slate-900/90" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">Ready to Transform Your Work?</h2>
          <p className="text-teal-100 text-lg mb-4">hello@kenzospace.co.ke &nbsp;|&nbsp; +254 700 000 000</p>
          <p className="text-slate-300 text-sm mb-10">Nairobi, Kenya — Mon–Fri 7am–9pm</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="px-10 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-teal-500/30">Start Free Trial</Link>
            <Link href="/about" className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all border border-white/25 backdrop-blur">Learn More</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
