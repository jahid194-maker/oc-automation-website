"use client";
import { ArrowRight, ShieldCheck, Clock, Globe } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Hero() {
  const { tr } = useLanguage();
  const h = tr.hero;

  const stats = [
    { value: "500K+", label: h.stat1 },
    { value: "48hr", label: h.stat2 },
    { value: "60+", label: h.stat3 },
    { value: "99%", label: h.stat4 },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.12) 0%, transparent 60%), linear-gradient(180deg, #0A0F1E 0%, #0D1526 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-4xl">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-8"
            style={{
              border: "1px solid rgba(201,168,76,0.3)",
              backgroundColor: "rgba(201,168,76,0.08)",
              color: "#E8C96A",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {h.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
            {h.line1}
            <br />
            {h.line2}{" "}
            <span style={{ color: "#C9A84C" }}>{h.highlight}</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed">
            {h.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-lg pulse-gold"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #E8C96A)",
                color: "#0A0F1E",
                boxShadow: "0 4px 24px rgba(201,168,76,0.3)",
              }}
            >
              {h.cta1}
              <ArrowRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base text-white border transition-all duration-200 hover:bg-white/5"
              style={{ borderColor: "rgba(255,255,255,0.2)" }}
            >
              {h.cta2}
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
            {[
              { icon: ShieldCheck, text: h.trust1 },
              { icon: Clock, text: h.trust2 },
              { icon: Globe, text: h.trust3 },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-slate-400">
                <Icon size={16} style={{ color: "#C9A84C" }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-20 rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(201,168,76,0.15)", backgroundColor: "rgba(201,168,76,0.15)" }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center py-8 px-4 text-center"
              style={{ backgroundColor: "rgba(13,21,38,0.95)" }}
            >
              <span className="text-3xl font-bold" style={{ color: "#C9A84C" }}>
                {s.value}
              </span>
              <span className="text-sm text-slate-400 mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
