"use client";
import { useState } from "react";

const WHATSAPP = "2348107862647";

export default function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name || !message) return setError("Please enter your name and a message.");
    setError("");
    const text = [
      "Hello Olampay Visa Support,",
      `Name: ${name}`,
      `Email: ${f.get("email") || "-"}`,
      `Visa category: ${f.get("category")}`,
      `Message: ${message}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  const field =
    "mt-1 w-full border-0 border-b border-white/30 bg-transparent px-0 py-2.5 text-base text-white outline-none transition placeholder:text-white/40 focus:border-[#D9B46A]";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <label className="block text-sm text-white/70">Full name
        <input name="name" required className={field} />
      </label>
      <label className="block text-sm text-white/70">Email
        <input name="email" type="email" className={field} />
      </label>
      <label className="block text-sm text-white/70">Visa category
        <select name="category" className={`${field} [&>option]:text-slate-900`}>
          <option>EB1A</option><option>O1</option><option>NIW</option>
          <option>UK Global Talent</option><option>Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm text-white/70">Message
        <textarea name="message" rows={3} required className={field} />
      </label>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <button className="rounded-full bg-[#D9B46A] px-7 py-3.5 text-base font-semibold text-[#10241E] transition hover:bg-[#E6C57F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B46A]">
        Send on WhatsApp
      </button>
      <p className="text-sm text-white/50">This opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
