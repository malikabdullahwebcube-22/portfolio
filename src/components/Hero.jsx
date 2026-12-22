import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[440px] w-[740px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              {PROFILE.availability}
              <span className="text-slate-500">·</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3 w-3 text-sky-400" />
                Karachi, PK
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m <span className="font-semibold text-slate-100">{PROFILE.name}</span> — a{' '}
              <span className="font-medium text-sky-400">
                {PROFILE.role} ({PROFILE.specialty})
              </span>
              . {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0F1624] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800/80"
              >
                LinkedIn
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B111E] px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-indigo-500/50 hover:text-white"
              >
                {copied ? <Check className="h-4 w-4 text-sky-400" /> : <Copy className="h-4 w-4 text-slate-400" />}
                {copied ? 'Copied to clipboard' : PROFILE.email}
              </button>
            </div>
          </div>

          {/* Right Column: Large Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto">
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-sky-500/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0F1624] p-2.5 shadow-2xl shadow-black/60">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/profile.jpg"
                    alt={PROFILE.name}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/55 to-transparent p-4 pt-12">
                    <p className="text-base font-bold text-white">{PROFILE.name}</p>
                    <p className="font-mono text-xs text-sky-400">
                      {PROFILE.role} · {PROFILE.specialty}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800/80 bg-[#0F1624]/60 p-4 backdrop-blur-sm transition hover:border-indigo-500/35"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{stat.label}</p>
              <p className="mt-1.5 text-2xl font-bold tracking-tight text-white">{stat.value}</p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
