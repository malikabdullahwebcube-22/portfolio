import { useState } from 'react';
import { Menu, X, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/10 font-mono text-sm font-semibold text-indigo-400 transition group-hover:border-indigo-400/60 group-hover:bg-indigo-500/20">
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-tight text-slate-100">{PROFILE.name}</p>
            <p className="font-mono text-[11px] text-slate-400">{PROFILE.specialty}</p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-slate-800/60 hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0F1624] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-700 hover:text-white"
            title="Copy email address"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-sky-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
            {copied ? 'Copied!' : 'Email'}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800/60 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#070B14] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800/60 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2 border-t border-slate-800/80 pt-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-[#0F1624] py-2 font-mono text-xs text-slate-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-sky-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
