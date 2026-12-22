"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { contactEmail } from "@/data/contact";

const fieldClass =
  "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const emailSubject = subject.trim() || "Portfolio inquiry";
  const body = [message.trim().replace(/\r?\n/g, "\r\n"), name.trim()].filter(Boolean).join("\r\n\r\n");
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
  const tooLong = mailto.length > 1800;
  const ready = Boolean(message.trim()) && !tooLong;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(
        `To: ${contactEmail}\nSubject: ${emailSubject}\n\n${body}`,
      );
      setCopyStatus("Draft copied. Paste it into a new email.");
    } catch {
      setCopyStatus("Could not copy automatically. Select and copy the text above.");
    }
  }

  return (
    <motion.section
      id="contact"
      className="max-w-6xl mx-auto px-6 py-20 bg-white text-black overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-bold text-center text-cyan-500 mb-14">CONTACT ME</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
        <div className="flex flex-col gap-6">
          <a href={`mailto:${contactEmail}`} className="w-full rounded-xl border border-cyan-400/40 px-6 py-5 text-center transition hover:border-cyan-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2 h-8 w-8 text-cyan-600">
              <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
            </svg>
            <span className="break-words text-sm text-gray-600">{contactEmail}</span>
          </a>
          <a href="https://github.com/shikoft" target="_blank" rel="noopener noreferrer" className="w-full rounded-xl border border-cyan-400/40 px-6 py-5 text-center transition hover:border-cyan-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2 h-8 w-8 text-cyan-600">
              <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />
            </svg>
            <span className="text-sm text-gray-600">GitHub / shikoft</span>
          </a>
        </div>

        <div className="w-full space-y-4 rounded-2xl bg-gray-100 p-6 md:col-span-2">
          <div>
            <h3 className="text-xl font-bold">Compose an email</h3>
            <p className="mt-1 text-sm text-slate-600">Write here, then open your email app to review and send.</p>
          </div>
          <label className="block space-y-1 text-sm font-semibold">
            <span>Your name <span className="font-normal text-slate-600">(optional)</span></span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} className={fieldClass} />
          </label>
          <label className="block space-y-1 text-sm font-semibold">
            <span>Subject</span>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Portfolio inquiry" maxLength={120} className={fieldClass} />
          </label>
          <label className="block space-y-1 text-sm font-semibold">
            <span>Message</span>
            <textarea aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={2000} className={fieldClass} />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ready ? mailto : undefined}
              aria-disabled={!ready}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-800 aria-disabled:pointer-events-none aria-disabled:opacity-50"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M13 5h6v6m0-6-9 9m7-1v6H5V7h6" />
              </svg>
              Open email app
            </a>
            <button type="button" onClick={copyDraft} disabled={!message.trim()} className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-black hover:border-cyan-400 disabled:opacity-50">
              Copy draft
            </button>
          </div>
          <p className="text-xs text-slate-600">
            {tooLong ? "This draft is too long for an email link. Use Copy draft instead." : "No email app set up? Copy the draft into your webmail."}
          </p>
          {copyStatus && <p role="status" className="text-sm text-slate-700">{copyStatus}</p>}
        </div>
      </div>
    </motion.section>
  );
}
