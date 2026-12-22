import { Briefcase, Building2, Calendar, Globe } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">Career</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Professional Experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Shipping multi-tenant SaaS products and Shopify apps in production for US-based merchants.
          </p>
        </div>

        <div className="space-y-8">
          {EXPERIENCE.map((job) => (
            <div
              key={`${job.company}-${job.role}`}
              className="rounded-2xl border border-slate-800/80 bg-[#0F1624]/60 p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-1.5 text-slate-200">
                          <Building2 className="h-3.5 w-3.5 text-indigo-400" />
                          {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Globe className="h-3.5 w-3.5 text-sky-400" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-indigo-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {job.period}
                </span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {job.highlights.map((item) => (
                  <div
                    key={item.product}
                    className="rounded-xl border border-slate-800/80 bg-[#0A0F1A]/80 p-5 transition hover:border-slate-700"
                  >
                    <h4 className="text-base font-semibold text-white">{item.product}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-[#0F1624] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
