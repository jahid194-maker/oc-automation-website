"use client";
import { Zap } from "lucide-react";
import { Lang, LANGUAGES } from "@/lib/translations";

const nativeNames: Record<Lang, string> = {
  en: "English",
  de: "Deutsch",
  pl: "Polski",
  es: "Español",
  it: "Italiano",
};

const prompt: Record<Lang, string> = {
  en: "Please select your language",
  de: "Bitte wählen Sie Ihre Sprache",
  pl: "Proszę wybrać język",
  es: "Por favor seleccione su idioma",
  it: "Si prega di selezionare la lingua",
};

export default function LanguageSelector({ onSelect }: { onSelect: (l: Lang) => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.12) 0%, transparent 60%), linear-gradient(180deg, #0A0F1E 0%, #0D1526 100%)",
      }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative flex flex-col items-center max-w-2xl w-full">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <div
            className="w-10 h-10 rounded flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)" }}
          >
            <Zap size={22} color="#0A0F1E" strokeWidth={2.5} />
          </div>
          <span className="text-white font-bold text-2xl tracking-tight">
            OC <span style={{ color: "#C9A84C" }}>Automation</span>
          </span>
        </div>

        {/* Prompts stacked */}
        <div className="text-center mb-10 space-y-1">
          {Object.values(prompt).map((p, i) => (
            <p
              key={i}
              className="text-sm font-medium"
              style={{ color: i === 0 ? "#E8C96A" : "rgba(148,163,184,0.5)" }}
            >
              {p}
            </p>
          ))}
        </div>

        {/* Language cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => onSelect(l.code)}
              className="flex flex-col items-center gap-2 py-6 px-4 rounded-2xl transition-all duration-200 hover:scale-105 group"
              style={{
                backgroundColor: "rgba(26,39,68,0.8)",
                border: "1px solid rgba(201,168,76,0.15)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.5)";
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(201,168,76,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.15)";
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(26,39,68,0.8)";
              }}
            >
              <span className="text-4xl leading-none">{l.flag}</span>
              <span className="text-white font-semibold text-sm">{nativeNames[l.code]}</span>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#C9A84C" }}>
                {l.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
