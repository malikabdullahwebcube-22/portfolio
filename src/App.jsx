import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationAndContact from './components/EducationAndContact';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <EducationAndContact />
      </main>
      <footer className="border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-slate-500">Ready for Vercel · {PROFILE.specialty}</p>
        </div>
      </footer>
    </div>
  );
}
