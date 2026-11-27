import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Globe, Share2, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-white font-black text-xl mb-3">
              KENZO <span className="text-teal-400">SPACE</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Premium co-working spaces designed for modern professionals and teams who demand excellence.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Share on X" className="w-8 h-8 bg-slate-800 hover:bg-teal-600 rounded-lg flex items-center justify-center transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" aria-label="External link" className="w-8 h-8 bg-slate-800 hover:bg-teal-600 rounded-lg flex items-center justify-center transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Website" className="w-8 h-8 bg-slate-800 hover:bg-teal-600 rounded-lg flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[["Home","/"],["Packages","/packages"],["Rooms","/rooms"],["About","/about"]].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-slate-400 hover:text-teal-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Account</h4>
            <ul className="space-y-2.5 text-sm">
              {[["Login","/login"],["Sign Up","/signup"],["Book a Suite","/booking"],["Dashboard","/dashboard"]].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-slate-400 hover:text-teal-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                123 Innovation Drive, Tech Hub, CA 94105
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                hello@kenzospace.com
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-teal-400 flex-shrink-0" />
                Mon–Fri 7am–9pm
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 Kenzo Space. All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-teal-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
