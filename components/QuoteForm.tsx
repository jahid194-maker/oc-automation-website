"use client";
import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const inputClass =
  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 border transition-all duration-200";
const inputStyle = {
  backgroundColor: "rgba(10,15,30,0.8)",
  border: "1px solid rgba(255,255,255,0.1)",
};

export default function QuoteForm() {
  const { tr } = useLanguage();
  const q = tr.quote;

  const [form, setForm] = useState({
    company: "", contact: "", email: "", phone: "",
    country: "", service: "", partNumber: "", manufacturer: "",
    quantity: "", urgency: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      setForm({ company: "", contact: "", email: "", phone: "", country: "", service: "", partNumber: "", manufacturer: "", quantity: "", urgency: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg(q.errorMsg);
    }
  };

  return (
    <section
      id="quote"
      className="py-24"
      style={{
        background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(201,168,76,0.08) 0%, transparent 60%), #0A0F1E",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            {q.eyebrow}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{q.heading}</h2>
          <p className="text-slate-400">{q.sub}</p>
        </div>

        {status === "success" ? (
          <div
            className="rounded-2xl p-12 text-center"
            style={{ backgroundColor: "#1A2744", border: "1px solid rgba(201,168,76,0.3)" }}
          >
            <CheckCircle size={56} className="mx-auto mb-4" style={{ color: "#C9A84C" }} />
            <h3 className="text-xl font-bold text-white mb-2">{q.successTitle}</h3>
            <p className="text-slate-400 mb-6">{q.successMsg}</p>
            <button
              onClick={() => setStatus("idle")}
              className="px-6 py-3 rounded-full text-sm font-semibold"
              style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }}
            >
              {q.submitAnother}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl p-8 lg:p-10"
            style={{ backgroundColor: "#1A2744", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="mb-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#C9A84C" }}>
                {q.secCompany}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.company}</label>
                  <input required className={inputClass} style={inputStyle} placeholder={q.placeholders.company} value={form.company} onChange={set("company")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.contact}</label>
                  <input required className={inputClass} style={inputStyle} placeholder={q.placeholders.contact} value={form.contact} onChange={set("contact")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.email}</label>
                  <input required type="email" className={inputClass} style={inputStyle} placeholder={q.placeholders.email} value={form.email} onChange={set("email")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.phone}</label>
                  <input type="tel" className={inputClass} style={inputStyle} placeholder={q.placeholders.phone} value={form.phone} onChange={set("phone")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.country}</label>
                  <input required className={inputClass} style={inputStyle} placeholder={q.placeholders.country} value={form.country} onChange={set("country")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.service}</label>
                  <select required className={inputClass} style={inputStyle} value={form.service} onChange={set("service")}>
                    <option value="">{q.placeholders.serviceDefault}</option>
                    {q.services.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#C9A84C" }}>
                {q.secPart}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.partNumber}</label>
                  <input className={inputClass} style={inputStyle} placeholder={q.placeholders.partNumber} value={form.partNumber} onChange={set("partNumber")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.manufacturer}</label>
                  <input className={inputClass} style={inputStyle} placeholder={q.placeholders.manufacturer} value={form.manufacturer} onChange={set("manufacturer")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.quantity}</label>
                  <input type="number" min="1" className={inputClass} style={inputStyle} placeholder="1" value={form.quantity} onChange={set("quantity")} />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">{q.labels.urgency}</label>
                  <select className={inputClass} style={inputStyle} value={form.urgency} onChange={set("urgency")}>
                    <option value="">{q.placeholders.urgencyDefault}</option>
                    {q.urgency.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs text-slate-400 mb-1.5">{q.labels.message}</label>
              <textarea
                rows={4}
                className={inputClass}
                style={inputStyle}
                placeholder={q.placeholders.message}
                value={form.message}
                onChange={set("message")}
              />
            </div>

            {status === "error" && (
              <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                <AlertCircle size={18} className="text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-400">{errorMsg}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:opacity-90 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#0A0F1E" }}
            >
              {status === "loading" ? (
                <>
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  {q.sendingBtn}
                </>
              ) : (
                <>
                  <Send size={18} />
                  {q.submitBtn}
                </>
              )}
            </button>

            <p className="text-center text-xs text-slate-500 mt-4">
              {q.consent}{" "}
              <a href="tel:+4969348763 62" className="hover:text-slate-300 transition-colors" style={{ color: "#C9A84C" }}>
                +49 69 34876362
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
