"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CONTACT, MANAGER, SOCIAL } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";

export function Contacto() {
  const [status, setStatus] = useState<Status>("idle");
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formspreeId) {
      setStatus("error");
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="relative bg-bg py-24 md:py-32">
      <div className="container-rumbo">
        <SectionTitle eyebrow="06 — Hablemos">Contacto</SectionTitle>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <Field label="Nombre" name="name" type="text" required />
            <Field label="Email" name="email" type="email" required />

            <div className="flex flex-col gap-2">
              <label
                htmlFor="kind"
                className="font-mono text-[10px] uppercase tracking-widest2 text-muted"
              >
                Tipo de consulta
              </label>
              <select
                id="kind"
                name="kind"
                required
                defaultValue=""
                className="border border-border bg-bg px-4 py-3 font-mono text-sm text-text outline-none focus:border-accent"
              >
                <option value="" disabled>
                  Elegí una opción
                </option>
                <option value="booking">Booking — Contratar a la banda</option>
                <option value="prensa">Prensa</option>
                <option value="fan">Fan</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-mono text-[10px] uppercase tracking-widest2 text-muted"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="resize-y border border-border bg-bg px-4 py-3 font-mono text-sm text-text outline-none focus:border-accent"
              />
            </div>

            <div className="flex flex-col items-start gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Enviando…" : "Enviar"}
              </button>

              {status === "success" && (
                <p className="font-mono text-xs uppercase tracking-widest2 text-accent-2">
                  ✓ Mensaje enviado. Te respondemos pronto.
                </p>
              )}
              {status === "error" && (
                <p className="font-mono text-xs uppercase tracking-widest2 text-accent">
                  No pudimos enviar el mensaje. Escribinos directo a {CONTACT.email}.
                </p>
              )}
            </div>
          </motion.form>

          {/* Direct info */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-8 border border-border bg-surface p-8"
          >
            <div>
              <p className="eyebrow">Directo</p>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="group flex items-center gap-3 text-text hover:text-accent transition-colors"
                  >
                    <span aria-hidden className="text-accent">✉</span>
                    <span className="font-mono">{CONTACT.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-text hover:text-accent transition-colors"
                  >
                    <span aria-hidden className="text-accent">◎</span>
                    <span className="font-mono">{CONTACT.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="divider-diag" />

            <div>
              <p className="eyebrow">Redes</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                <SocialLink href={SOCIAL.spotify} label="Spotify" />
                <SocialLink href={SOCIAL.youtube} label="YouTube" />
                <SocialLink href={SOCIAL.tiktok} label="TikTok" />
                <SocialLink href={SOCIAL.instagram} label="Instagram" />
                <SocialLink href={SOCIAL.linktree} label="Linktree" />
              </ul>
            </div>

            <div className="divider-diag" />

            <div>
              <p className="eyebrow">Management</p>
              <p className="mt-3 font-display text-xl uppercase tracking-wider2">
                {MANAGER.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
                {MANAGER.role}
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                <li>
                  <a
                    href={MANAGER.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-text hover:text-accent transition-colors"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 flex-none fill-current text-accent">
                      <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.1-3.5-8.3ZM12 21.5a9.9 9.9 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.9 9.9 0 1 1 18.4-5.2A9.9 9.9 0 0 1 12 21.5Zm5.4-7.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.3.2-.6.1c-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.5-.3Z"/>
                    </svg>
                    <span className="font-mono">WhatsApp · {MANAGER.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${MANAGER.phoneLink}`}
                    className="group flex items-center gap-3 text-text hover:text-accent transition-colors"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 flex-none fill-current text-accent">
                      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.4 21 3 14.6 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.4.6 3.5.1.3 0 .7-.2 1l-2.3 2.3Z"/>
                    </svg>
                    <span className="font-mono">{MANAGER.phone}</span>
                  </a>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="font-mono text-[10px] uppercase tracking-widest2 text-muted"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="border border-border bg-bg px-4 py-3 font-mono text-sm text-text outline-none focus:border-accent"
      />
    </div>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-widest2 text-text/80 hover:border-accent hover:text-accent transition-colors"
      >
        {label}
      </a>
    </li>
  );
}
