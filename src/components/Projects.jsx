import { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, KeyRound, Layers, Lock, PackageCheck } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [expandedId, setExpandedId] = useState('paydrop-licenses');

  return (
    <section id="projects" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">Case Studies</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production SaaS Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            End-to-end architecture across React, Node.js, Prisma, PostgreSQL, and Shopify Extensions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => {
            const isExpanded = expandedId === project.id;
            const isPrimary = project.accent === 'emerald';

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0F1624]/70 p-6 transition hover:border-slate-700 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isPrimary
                            ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-400'
                            : 'border-sky-500/35 bg-sky-500/10 text-sky-400'
                        }`}
                      >
                        {isPrimary ? <KeyRound className="h-5 w-5" /> : <PackageCheck className="h-5 w-5" />}
                      </span>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {project.role}
                        </span>
                        <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
                        isPrimary
                          ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300'
                          : 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-200">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isPrimary ? 'bg-indigo-400' : 'bg-sky-400'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-[#0A0F1A] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                  >
                    {isExpanded ? (
                      <>
                        Hide System Architecture <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Inspect System Architecture <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-[#0A0F1A] p-4 text-xs">
                      <div>
                        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                          API &amp; Webhook Surface
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {project.architecture.endpoints.map((ep) => (
                            <code
                              key={ep}
                              className="rounded bg-[#0F1624] px-2 py-0.5 font-mono text-[11px] text-indigo-300 ring-1 ring-slate-800"
                            >
                              {ep}
                            </code>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          <Lock className="h-3.5 w-3.5 text-sky-400" />
                          Security &amp; Integrity
                        </p>
                        <p className="mt-1 text-slate-300">{project.architecture.security}</p>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          <Layers className="h-3.5 w-3.5 text-indigo-400" />
                          Shopify Surfaces
                        </p>
                        <p className="mt-1 text-slate-300">{project.architecture.extensions.join(' · ')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
