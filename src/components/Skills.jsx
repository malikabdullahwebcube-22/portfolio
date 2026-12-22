import { useState } from 'react';
import { Code2, Database, Server, ShoppingBag } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  shopify: ShoppingBag,
  databases: Database,
};

export default function Skills() {
  const [selected, setSelected] = useState('all');

  const visibleCategories =
    selected === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">Tech Stack</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected('all')}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                selected === 'all'
                  ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/25'
                  : 'border border-slate-800 bg-[#0F1624] text-slate-300 hover:border-slate-700'
              }`}
            >
              All Stack
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelected(cat.id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                  selected === cat.id
                    ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/25'
                    : 'border border-slate-800 bg-[#0F1624] text-slate-300 hover:border-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-800/80 bg-[#0F1624]/60 p-6 transition hover:border-indigo-500/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{category.label}</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-800 bg-[#0A0F1A] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-indigo-500/40 hover:text-indigo-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
