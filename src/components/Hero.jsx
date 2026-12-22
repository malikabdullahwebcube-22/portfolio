import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, MapPin, ShieldCheck, Terminal, Webhook } from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolioData';

const TERMINAL_TABS = [
  {
    id: 'licenses',
    label: 'Paydrop Licenses API',
    method: 'POST',
    endpoint: '/api/v1/licenses/activate',
    snippet: `{
  "licenseKey": "PDRP-9F4A-88C2-MERN",
  "deviceFingerprint": "sha256:8e9a1f...c42b",
  "tenantStore": "merchant-store.myshopify.com",
  "status": "ACTIVE",
  "activationsUsed": 1,
  "maxDevices": 3,
  "syncedExtensions": [
    "Checkout UI",
    "Customer Account UI",
    "Theme App Extension"
  ]
}`,
    footer: 'Prisma + PostgreSQL · SHA-256 Device Tracking',
  },
  {
    id: 'downloads',
    label: 'Digital Downloads',
    method: 'WEBHOOK',
    endpoint: 'webhooks/refunds/create',
    snippet: `{
  "event": "refunds/create",
  "lineItemScope": "partial_or_full",
  "action": [
    "revoke_download_links",
    "expire_gcs_signed_urls",
    "send_deactivation_email"
  ],
  "versioning": "slot_based_prisma_tx",
  "portal": "Liquid Theme App Extension"
}`,
    footer: 'Google Cloud Storage · Atomic Prisma Transactions',
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('licenses');
  const [copied, setCopied] = useState(false);

  const currentTab = TERMINAL_TABS.find((t) => t.id === activeTab) || TERMINAL_TABS[0];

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
              <span className="font-medium text-sky-400">{PROFILE.role} ({PROFILE.specialty})</span>.{' '}
              {PROFILE.summary}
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

          {/* Right Column: Interactive Architecture Preview */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0F1624]/90 shadow-2xl shadow-black/60 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0A0F1A] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-500/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                  production-architecture.json
                </span>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-800/80 bg-[#0A0F1A]/60 p-1.5">
                {TERMINAL_TABS.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                        isActive
                          ? 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/35'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Endpoint bar */}
              <div className="flex items-center gap-2 border-b border-slate-800/60 bg-[#0B111E] px-4 py-2.5 font-mono text-xs">
                <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                  {currentTab.method}
                </span>
                <span className="truncate text-slate-300">{currentTab.endpoint}</span>
              </div>

              {/* Code body */}
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-300">
                <code>{currentTab.snippet}</code>
              </pre>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0A0F1A] px-4 py-2.5 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                  {currentTab.footer}
                </span>
                <Webhook className="h-3.5 w-3.5 text-sky-400" />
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
