"use client";
import { useLanguage } from "@/lib/LanguageContext";

const brands = [
  "Siemens", "Mitsubishi", "Omron", "Fanuc", "Beckhoff",
  "Schneider Electric", "ABB", "Allen-Bradley", "Yaskawa",
  "Keyence", "Pilz", "Phoenix Contact", "Lenze", "SEW-Eurodrive",
];

export default function Manufacturers() {
  const { tr } = useLanguage();
  const doubled = [...brands, ...brands];
  return (
    <section
      id="manufacturers"
      className="py-16 overflow-hidden"
      style={{ borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)", backgroundColor: "#0D1526" }}
    >
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium uppercase tracking-widest" style={{ color: "#C9A84C" }}>
          {tr.manufacturers.heading}
        </p>
      </div>
      <div className="relative">
        <div className="flex marquee-track whitespace-nowrap">
          {doubled.map((brand, i) => (
            <div
              key={i}
              className="inline-flex items-center justify-center mx-8 px-6 py-3 rounded-lg flex-shrink-0"
              style={{
                border: "1px solid rgba(201,168,76,0.15)",
                backgroundColor: "rgba(26,39,68,0.6)",
                minWidth: "160px",
              }}
            >
              <span className="text-sm font-semibold text-slate-300">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
