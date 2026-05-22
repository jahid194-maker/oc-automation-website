"use client";
import { Network, MessageSquare, UserCheck, Zap, Lock, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const icons = [Network, MessageSquare, UserCheck, Zap, Lock, TrendingUp];

export default function WhyUs() {
  const { tr } = useLanguage();
  const w = tr.whyUs;

  return (
    <section id="why-us" className="py-24" style={{ backgroundColor: "#0D1526" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            {w.eyebrow}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{w.heading}</h2>
          <p className="text-slate-400 max-w-xl mx-auto">{w.sub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {w.items.map((r, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={r.title}
                className="p-6 rounded-2xl card-glow transition-all duration-300 gold-border-l"
                style={{
                  backgroundColor: "#1A2744",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #C9A84C",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: "rgba(201,168,76,0.1)" }}
                >
                  <Icon size={20} style={{ color: "#C9A84C" }} />
                </div>
                <h3 className="font-semibold text-white mb-2">{r.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{r.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
