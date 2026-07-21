import { ResearchContent } from "../types";
import { BookOpen, Award, Layers, ArrowUpRight, CheckCircle2, Bookmark } from "lucide-react";

interface ResearchSectionProps {
  research: ResearchContent;
}

export default function ResearchSection({ research }: ResearchSectionProps) {
  return (
    <section id="research-section" className="py-20 border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16">
          <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
            <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">ACADEMIC RIGOR & VISION</span>
            <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
          </div>
          <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white mt-2 leading-tight">
            Research & Publications
          </h2>
          <p className="text-slate-500 dark:text-zinc-400 mt-4 max-w-xl leading-relaxed text-sm">
            Bridging academic mathematical precision with battle-tested distributed engineering. My work focuses on edge efficiency and multi-agent coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Research Interests Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Research Interests
              </h3>
            </div>

            <div className="space-y-3">
              {research?.interests?.map((interest, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-850 flex gap-3.5"
                >
                  <Bookmark className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 dark:text-zinc-300 font-medium leading-relaxed">
                    {interest}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Current & Future Research columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Current Research */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Active Manuscripts
                </h3>
              </div>

              <div className="space-y-4">
                {research?.current?.map((cur, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 shadow-2xs hover:shadow-sm hover:border-slate-200 transition-all"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-500">
                        {cur.title}
                      </h4>
                      <span className="text-[10px] shrink-0 font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/20">
                        {cur.status}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-zinc-400 text-xs mt-3 leading-relaxed">
                      {cur.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Future Publications */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-9 w-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Future Research & Book Notes
                </h3>
              </div>

              <div className="space-y-4">
                {research?.future?.map((fut, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 shadow-2xs hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {fut.title}
                      </h4>
                      <span className="text-[10px] shrink-0 font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/20">
                        {fut.status}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-zinc-400 text-xs mt-3 leading-relaxed">
                      {fut.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
