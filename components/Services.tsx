"use client";
import { Search, RefreshCw, Wrench } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const icons = [Search, RefreshCw, Wrench];

export default function Services() {
  const { tr } = useLanguage();
  const s = tr.services;

  return (
    <section id="services" className="py-24" style={{ backgroundColor: "#0A0F1E" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            {s.eyebrow}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{s.heading}</h2>
          <p className="text-slate-400 max-w-xl mx-auto">{s.sub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {s.items.map((item, idx) => {
            const Icon = icons[idx];
            const featured = idx === 1;
            return (
              <div
                key={item.title}
                className="relative rounded-2xl p-8 flex flex-col card-glow transition-all duration-300"
                style={{
                  backgroundColor: featured ? "rgba(201,168,76,0.06)" : "#1A2744",
                  border: featured
                    ? "1px solid rgba(201,168,76,0.4)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                {featured && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }}
                  >
                    {s.badge}
                  </div>
                )}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: "rgba(201,168,76,0.12)" }}
                >
                  <Icon size={22} style={{ color: "#C9A84C" }} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#C9A84C" }}>
                  {item.subtitle}
                </p>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#C9A84C" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#quote"
                  className="mt-8 text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                  style={
                    featured
                      ? { background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }
                      : { border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C" }
                  }
                >
                  {s.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
