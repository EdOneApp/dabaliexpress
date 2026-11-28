"use client";
import { useState } from "react";
import { Check, Mail, MessageCircle } from "lucide-react";
import { BRAND, waLink } from "@/lib/site";

export type Field = { name: string; label: string; type?: "text" | "tel" | "email" | "select" | "textarea"; options?: string[]; required?: boolean; placeholder?: string; full?: boolean };

/** Formulaire sans serveur : le message est envoyé sur WhatsApp (ou par e-mail) déjà rempli. */
export default function WaForm({ title, fields, submit = "Envoyer sur WhatsApp", dark = false }: { title: string; fields: Field[]; submit?: string; dark?: boolean }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const missing = fields.filter((f) => f.required && !(values[f.name] ?? "").trim());
  const text = [`*${title}*`, ...fields.filter((f) => values[f.name]?.trim()).map((f) => `${f.label} : ${values[f.name].trim()}`)].join("\n");

  function go(channel: "wa" | "mail") {
    setTouched(true);
    if (missing.length) return;
    if (channel === "wa") window.open(waLink(text), "_blank", "noopener");
    else window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text.replace(/\*/g, ""))}`;
    setDone(true);
  }

  const field = dark ? "dx-field border-white/15 bg-white/10 text-white placeholder:text-white/40" : "dx-field";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        go("wa");
      }}
      className="grid gap-4 sm:grid-cols-2"
      noValidate
    >
      {fields.map((f) => (
        <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
          <label className={`dx-label ${dark ? "!text-white/60" : ""}`} htmlFor={`f-${f.name}`}>
            {f.label}
            {f.required && " *"}
          </label>
          {f.type === "select" ? (
            <select id={`f-${f.name}`} className={field} value={values[f.name] ?? ""} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}>
              <option value="">Choisir…</option>
              {f.options!.map((o) => (
                <option key={o} className="text-night">
                  {o}
                </option>
              ))}
            </select>
          ) : f.type === "textarea" ? (
            <textarea id={`f-${f.name}`} rows={4} className={field} placeholder={f.placeholder} value={values[f.name] ?? ""} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
          ) : (
            <input id={`f-${f.name}`} type={f.type ?? "text"} className={field} placeholder={f.placeholder} value={values[f.name] ?? ""} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
          )}
          {touched && f.required && !(values[f.name] ?? "").trim() && <p className="mt-1 text-xs font-semibold text-red">Champ requis.</p>}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-4 font-extrabold uppercase text-white shadow-[0_8px_0_-2px_#0b5a2e]">
          <MessageCircle size={18} /> {submit}
        </button>
        <button type="button" onClick={() => go("mail")} className={`inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold ${dark ? "bg-white/10" : "bg-sand"}`}>
          <Mail size={18} /> Par e-mail
        </button>
        {done && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-leaf">
            <Check size={16} /> Message prêt, il ne reste qu&apos;à l&apos;envoyer.
          </span>
        )}
      </div>
    </form>
  );
}
