import { useApp } from "../context/AppContext";
import { AboutValue, AboutTimeline } from "../types";

export default function About() {
  const { db } = useApp();

  if (!db) return null;

  return (
    <div className="max-w-6xl mx-auto pt-32">
      
            {/* 3. ABOUT STORY & JOURNEY */}
            <section id="about-section" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-16 py-10">
              {/* Left story text */}
              <div className="lg:col-span-3 space-y-6">
                {/* Section heading decorated with high contrast elements */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">STORY & VALUES</span>
                  <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
                </div>
                <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.1] mb-6">
                  The Philosophy of Intelligent Automation
                </h2>
      
                <p className="text-slate-600 dark:text-zinc-300 text-sm md:text-base leading-relaxed">
                  {db.about.storyText}
                </p>
      
                {/* Mission Box */}
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-850/80">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">
                    Mission Statement
                  </span>
                  <p className="text-sm font-display font-medium text-slate-800 dark:text-zinc-200 mt-2 leading-relaxed">
                    "{db.about.missionText}"
                  </p>
                </div>
      
                {/* Core values block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                  {db.about.values?.map((val: AboutValue, idx: number) => (
                    <div key={idx} className="space-y-1.5">
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {val.title}
                      </h4>
                      <p className="text-slate-500 dark:text-zinc-400 text-xs leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
      
              {/* Right timeline */}
              <div className="lg:col-span-2 space-y-8">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Milestone Chronology
                </h3>
      
                <div className="relative border-l border-slate-200 dark:border-zinc-800 pl-6 ml-1 space-y-8">
                  {db.about.timeline?.map((time: AboutTimeline, idx: number) => (
                    <div key={idx} className="relative group">
                      <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white dark:border-zinc-900 bg-blue-500 group-hover:scale-125 transition-transform" />
                      <span className="text-xs font-mono font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded">
                        {time.year}
                      </span>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-2 leading-tight">
                        {time.title}
                      </h4>
                      <p className="text-slate-500 dark:text-zinc-400 text-xs mt-1.5 leading-relaxed">
                        {time.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
    </div>
  );
}