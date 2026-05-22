"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Zap, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { LANGUAGES } from "@/lib/translations";

export default function Navbar() {
  const { lang, setLang, tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const links = [
    { href: "#services", label: tr.nav.services },
    { href: "#manufacturers", label: tr.nav.manufacturers },
    { href: "#why-us", label: tr.nav.whyUs },
    { href: "#faq", label: tr.nav.faqs },
  ];

  const current = LANGUAGES.find((l) => l.code === lang)!;

  return (
    <header
      style={{
        backgroundColor: scrolled ? "rgba(10,15,30,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-18 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)" }}
          >
            <Zap size={18} color="#0A0F1E" strokeWidth={2.5} />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            OC <span style={{ color: "#C9A84C" }}>Automation</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-300 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* Language switcher */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-white/5"
            >
              <span>{current.flag}</span>
              <span className="font-medium">{current.label}</span>
              <ChevronDown
                size={14}
                style={{
                  transform: langOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 top-full mt-1 rounded-xl overflow-hidden py-1 min-w-[120px]"
                style={{
                  backgroundColor: "rgba(10,15,30,0.98)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  backdropFilter: "blur(12px)",
                }}
              >
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors hover:bg-white/5"
                    style={{ color: l.code === lang ? "#C9A84C" : "#94a3b8" }}
                  >
                    <span>{l.flag}</span>
                    <span className="font-medium">{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="tel:+4969348763 62"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            +49 69 34876362
          </a>
          <a
            href="#quote"
            className="text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }}
          >
            {tr.nav.requestQuote}
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{ backgroundColor: "rgba(10,15,30,0.98)", borderColor: "rgba(201,168,76,0.2)" }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white text-base py-1"
            >
              {l.label}
            </a>
          ))}
          {/* Mobile language switcher */}
          <div className="flex flex-wrap gap-2 pt-1">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={
                  l.code === lang
                    ? { background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }
                    : { border: "1px solid rgba(201,168,76,0.3)", color: "#94a3b8" }
                }
              >
                {l.flag} {l.label}
              </button>
            ))}
          </div>
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="text-center font-semibold px-5 py-3 rounded-full mt-2"
            style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }}
          >
            {tr.nav.requestQuote}
          </a>
        </div>
      )}
    </header>
  );
}
