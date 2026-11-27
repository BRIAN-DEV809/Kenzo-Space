import Image from "next/image";
import Link from "next/link";
import { Target, Sprout, Leaf, Rocket } from "lucide-react";
import { IMAGES } from "@/lib/images";

export const metadata = { title: "About Us – Kenzo Space" };

const values = [
  { icon: Target, title: "Focus First", desc: "Every design decision reduces friction and maximises deep work." },
  { icon: Sprout, title: "Community Growth", desc: "We curate a community that uplifts every member." },
  { icon: Leaf, title: "Sustainability", desc: "Carbon-neutral operations and green-certified buildings." },
  { icon: Rocket, title: "Innovation", desc: "Always testing the next thing that makes work better." },
];

const locations = ["San Francisco, CA","New York, NY","Austin, TX","Seattle, WA","Miami, FL","Chicago, IL","Los Angeles, CA","Boston, MA","Denver, CO","Atlanta, GA","Portland, OR","Nashville, TN"];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <Image src={IMAGES.aboutBg} alt="About Kenzo Space" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-teal-500/30 mb-5">Our Story</span>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-4">Built for the Way<br />People Work Today</h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">We believe great work happens in great spaces. We build them.</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-6">Our Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-5">Kenzo Space was founded in 2018 with a simple belief: the best work in the world comes from people who feel energised, connected, and inspired by their environment.</p>
              <p className="text-slate-600 leading-relaxed mb-5">We've grown from a single San Francisco loft to a network of 12 premium locations across the US — each one designed from the ground up to remove distractions and amplify output.</p>
              <p className="text-slate-600 leading-relaxed mb-8">From solo founders to Fortune 500 teams, our members share one thing: they refuse to settle for ordinary workspaces.</p>
              <Link href="/booking" className="inline-block px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-colors">Visit a Space</Link>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image src={IMAGES.hero} alt="Our team at Kenzo Space" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black text-slate-900 text-center mb-14">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                  <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Where to Find Us</h2>
          <p className="text-slate-500 mb-10">12 locations and growing. Your workspace is always close by.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {locations.map((loc) => (
              <span key={loc} className="bg-teal-50 text-teal-700 font-semibold text-sm px-4 py-2 rounded-full border border-teal-100">{loc}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <Image src={IMAGES.heroBg} alt="CTA" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-teal-900/85" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-5">Come Work With Us</h2>
          <p className="text-teal-100 text-lg mb-10">Tour any Kenzo Space for free — no commitment required.</p>
          <Link href="/booking" className="inline-block px-10 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-2xl transition-colors shadow-xl">Book a Free Tour</Link>
        </div>
      </section>
    </main>
  );
}
