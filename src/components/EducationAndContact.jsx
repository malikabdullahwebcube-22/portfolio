import { useState } from 'react';
import { Check, Copy, ExternalLink, GraduationCap, Mail, MapPin, Phone, Send } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export default function EducationAndContact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* Education Section */}
      <section id="education" className="border-b border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">Academic Background</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Education</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0F1624]/60 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0A0F1A] text-indigo-400">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-slate-800 bg-[#0A0F1A] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-white">{edu.degree}</h3>
                  <p className="mt-2 text-sm text-slate-400">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl border border-slate-800/80 bg-[#0F1624]/70 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3.5">
                <img
                  src="/profile.jpg"
                  alt={PROFILE.name}
                  className="h-14 w-14 rounded-2xl border border-indigo-500/35 object-cover object-[50%_18%]"
                />
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">Get in Touch</p>
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                </div>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Let&apos;s build your next SaaS or Shopify App.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Open to full-time remote roles, MERN stack engineering, and custom Shopify App development.
              </p>

              <div className="mt-8 space-y-3.5 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 truncate text-slate-200 hover:text-indigo-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-2 shrink-0 text-slate-400 hover:text-white"
                    title="Copy email"
                  >
                    {copied ? <Check className="h-4 w-4 text-sky-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 text-slate-200 transition hover:border-slate-700"
                >
                  <Phone className="h-4 w-4 text-indigo-400" />
                  <span>{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 text-slate-200 transition hover:border-slate-700"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLink className="h-4 w-4 text-sky-400" />
                    LinkedIn Profile
                  </span>
                  <span className="font-mono text-xs text-slate-400">Connect →</span>
                </a>

                <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-slate-400">
                  <MapPin className="h-4 w-4 text-indigo-400" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-slate-400">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:border-indigo-500/70"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-slate-400">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:border-indigo-500/70"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-slate-400">
                  Project or Role Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your MERN stack or Shopify App project..."
                  className="w-full rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:border-indigo-500/70"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {submitted ? 'Opening Email Client...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
