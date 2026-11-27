import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";

export const metadata = { title: "Rooms & Spaces – Kenzo Space" };

export default function RoomsPage() {
  return (
    <main>
      {/* Header */}
      <section className="relative py-28 overflow-hidden bg-slate-900">
        <Image src={IMAGES.aboutBg} alt="Rooms header" fill className="object-cover opacity-30" sizes="100vw" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-teal-500/30 mb-5">Our Spaces</span>
          <h1 className="text-5xl font-black text-white mb-5">Rooms for Every Need</h1>
          <p className="text-slate-300 text-lg leading-relaxed">From quiet focus pods to executive boardrooms — find the perfect space for your work style.</p>
        </div>
      </section>

      {/* Room Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMAGES.rooms.map((room) => (
              <div key={room.name} className="group rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300">
                <div className="relative h-52 overflow-hidden">
                  <Image src={room.image} alt={room.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Link
                    href={`/booking?room=${encodeURIComponent(room.name)}`}
                    className="absolute bottom-4 inset-x-4 bg-teal-500 hover:bg-teal-400 text-white text-sm font-bold text-center py-2.5 rounded-xl opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Book Now
                  </Link>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 mb-1">{room.name}</h3>
                  <p className="text-teal-600 text-xs font-semibold uppercase tracking-wide">{room.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-4">Need a Custom Setup?</h2>
          <p className="text-slate-500 mb-8">Our team will help you configure the perfect space for your team size and workflow.</p>
          <Link href="/booking" className="inline-block px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-colors shadow-lg shadow-teal-500/20">
            Talk to Us
          </Link>
        </div>
      </section>
    </main>
  );
}
