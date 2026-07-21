import { useState } from "react";
import { ExpertiseItem } from "../types";
import { CheckCircle, Shield, Compass, Cpu, Layers } from "lucide-react";
import { motion } from "motion/react";

interface ExpertiseGridProps {
  expertise: ExpertiseItem[];
}

export default function ExpertiseGrid({ expertise }: ExpertiseGridProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // Map categories to beautiful specific icons
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "artificial intelligence":
        return <Cpu className="h-5 w-5 text-blue-500" />;
      case "backend & cloud":
        return <Layers className="h-5 w-5 text-indigo-500" />;
      case "system design":
        return <Compass className="h-5 w-5 text-emerald-500" />;
      default:
        return <Shield className="h-5 w-5 text-teal-500" />;
    }
  };

  return (
    <section id="expertise-section" className="py-20 border-t border-slate-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16">
          <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
            <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">TECHNICAL ARSENAL</span>
            <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
          </div>
          <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white mt-2 leading-tight">
            Areas of Expertise
          </h2>
          <p className="text-slate-500 dark:text-zinc-400 mt-4 max-w-2xl leading-relaxed text-sm md:text-base">
            No placeholder buzzwords. These are domains where I regularly write production code, conduct system reviews, and publish research notes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((exp) => (
            <div
              id={`expertise-card-${exp.category.replace(/\s+/g, "-").toLowerCase()}`}
              key={exp.category}
              onMouseEnter={() => setHoveredCategory(exp.category)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 group-hover:scale-105 transition-transform">
                    {getCategoryIcon(exp.category)}
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                    {exp.category}
                  </h3>
                </div>

                <ul className="space-y-3.5">
                  {exp.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className="h-4.5 w-4.5 text-blue-500/80 shrink-0 mt-0.5" />
                      <span className="text-slate-600 dark:text-zinc-300 font-medium leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-50 dark:border-zinc-850/50 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
                  {exp.items.length} Core Skills
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 transition-all group-hover:scale-150" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
