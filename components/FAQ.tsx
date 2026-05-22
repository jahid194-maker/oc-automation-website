"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function FAQ() {
  const { tr } = useLanguage();
  const f = tr.faq;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24" style={{ backgroundColor: "#0A0F1E" }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            {f.eyebrow}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{f.heading}</h2>
          <p className="text-slate-400">
            {f.sub}{" "}
            <a href="mailto:contact@oc-automation.com" style={{ color: "#C9A84C" }}>
              contact@oc-automation.com
            </a>
          </p>
        </div>

        <div className="space-y-3">
          {f.items.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-200"
              style={{
                backgroundColor: "#1A2744",
                border: open === i ? "1px solid rgba(201,168,76,0.35)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-medium text-white pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  style={{
                    color: "#C9A84C",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                    flexShrink: 0,
                  }}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
