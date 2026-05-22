"use client";
import { Zap, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { tr } = useLanguage();
  const f = tr.footer;

  const linkGroups = [
    { title: f.servicesTitle, items: f.services },
    { title: f.companyTitle, items: f.company },
    { title: f.legalTitle, items: f.legal },
  ];

  return (
    <footer style={{ backgroundColor: "#070C18", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)" }}
              >
                <Zap size={18} color="#0A0F1E" strokeWidth={2.5} />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                OC <span style={{ color: "#C9A84C" }}>Automation</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">{f.tagline}</p>
            <div className="space-y-2">
              <a href="mailto:contact@oc-automation.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Mail size={14} style={{ color: "#C9A84C" }} />
                contact@oc-automation.com
              </a>
              <a href="tel:+4969348763 62" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Phone size={14} style={{ color: "#C9A84C" }} />
                +49 69 34876362
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={14} style={{ color: "#C9A84C" }} />
                Frankfurt, Germany
              </div>
            </div>
          </div>

          {linkGroups.map(({ title, items }) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#C9A84C" }}>
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p>© {new Date().getFullYear()} {f.copyright}</p>
          <p>{f.registered}</p>
        </div>
      </div>
    </footer>
  );
}
