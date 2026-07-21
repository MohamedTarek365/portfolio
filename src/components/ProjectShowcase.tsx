import { useState } from "react";
import { ProjectItem } from "../types";
import { Github, ExternalLink, ArrowUpRight, X, Layers, AlertTriangle, ShieldCheck, HelpCircle, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects-section" className="py-20 border-t border-slate-100 dark:border-zinc-900 bg-slate-50/50 dark:bg-zinc-950/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
              <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">REPRESENTATIVE WORK</span>
              <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
            </div>
            <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white mt-2 leading-tight">
              Featured Systems
            </h2>
            <p className="text-slate-500 dark:text-zinc-400 mt-4 max-w-xl leading-relaxed text-sm">
              Click any project block to audit the problem definition, solution, architecture review, outcomes, and future development paths.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {categories.map((cat) => (
              <button
                id={`project-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase border transition-all ${
                  selectedCategory === cat
                    ? "bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-zinc-900"
                    : "bg-white border-slate-200 dark:bg-zinc-900 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-slate-350 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              id={`project-card-${p.id}`}
              key={p.id}
              onClick={() => setSelectedProject(p)}
              className="group bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl hover:border-slate-250 dark:hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-zinc-950">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                      Deep Dive System Specs <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    {p.category}
                  </span>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-1 group-hover:text-blue-500 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 dark:text-zinc-400 text-sm mt-3.5 leading-relaxed line-clamp-3">
                    {p.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-50 dark:border-zinc-850/50 flex flex-wrap gap-1.5">
                {p.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono font-medium px-2 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 rounded"
                  >
                    {tech}
                  </span>
                ))}
                {p.techStack.length > 4 && (
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded">
                    +{p.techStack.length - 4} More
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div
            id="project-detail-modal"
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-zinc-800 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image banner & Title */}
              <div className="relative aspect-video md:aspect-[21/9] w-full overflow-hidden bg-slate-100 dark:bg-zinc-950 border-b border-slate-100 dark:border-zinc-850">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-6 flex flex-col justify-end">
                  <span className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-black text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  id="close-project-modal"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/50 text-white hover:bg-slate-950/80 transition-colors border border-white/10"
                  aria-label="Close Modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Specs & Narrative Details */}
              <div className="p-6 md:p-8 space-y-8">
                {/* Specs overview strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-850">
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-bold">Role</h4>
                    <p className="text-xs font-semibold text-slate-800 dark:text-zinc-200 mt-1">AI Lead Architect</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-bold">Status</h4>
                    <p className="text-xs font-semibold text-slate-800 dark:text-zinc-200 mt-1">Production-Ready</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-bold">GitHub Code</h4>
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-blue-500 hover:underline mt-1 flex items-center gap-1"
                    >
                      Repository <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 font-bold">Live Demo</h4>
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-blue-500 hover:underline mt-1 flex items-center gap-1"
                    >
                      Web link <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Detailed columns */}
                  <div className="md:col-span-2 space-y-6">
                    {/* Problem */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-mono font-bold text-red-500 flex items-center gap-2 uppercase tracking-wider">
                        <AlertTriangle className="h-4 w-4" /> The Problem
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-medium">
                        {selectedProject.problem}
                      </p>
                    </div>

                    {/* Solution */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-mono font-bold text-emerald-500 flex items-center gap-2 uppercase tracking-wider">
                        <ShieldCheck className="h-4 w-4" /> The Solution
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>

                    {/* Architecture description */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-mono font-bold text-blue-500 flex items-center gap-2 uppercase tracking-wider">
                        <Layers className="h-4 w-4" /> System Architecture
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-mono text-xs bg-slate-50 dark:bg-zinc-950 p-4 border border-slate-100 dark:border-zinc-850/80 rounded-xl">
                        {selectedProject.architecture}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack column & Side metrics */}
                  <div className="space-y-6">
                    {/* Tech stack list */}
                    <div className="p-5 rounded-xl border border-slate-150 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-4">
                        Tech Stack Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono font-semibold px-2.5 py-1 bg-slate-150 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Lessons Learned */}
                    {selectedProject.lessonsLearned && (
                      <div className="p-5 rounded-xl border border-amber-100 dark:border-amber-950/20 bg-amber-50/20 dark:bg-amber-950/10">
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-2">
                          <HelpCircle className="h-4 w-4" /> Lessons Learned
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                          {selectedProject.lessonsLearned}
                        </p>
                      </div>
                    )}

                    {/* Future Improvements */}
                    {selectedProject.futureImprovements && (
                      <div className="p-5 rounded-xl border border-blue-100 dark:border-blue-950/20 bg-blue-50/20 dark:bg-blue-950/10">
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5 mb-2">
                          <Lightbulb className="h-4 w-4" /> Future Scope
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                          {selectedProject.futureImprovements}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Outcome strip */}
                <div className="p-6 rounded-xl bg-slate-900 text-white dark:bg-zinc-950 border border-slate-800 dark:border-zinc-800 shadow-md">
                  <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
                    Core Metrics & Business Results
                  </h4>
                  <p className="text-base font-display font-medium mt-2 leading-relaxed">
                    {selectedProject.results}
                  </p>
                </div>
              </div>

              {/* Modal footer action */}
              <div className="p-6 border-t border-slate-100 dark:border-zinc-850 flex items-center justify-end gap-3 bg-slate-50/50 dark:bg-zinc-950/10 rounded-b-2xl">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 border border-slate-250 dark:border-zinc-800 rounded-lg text-sm font-semibold hover:bg-white dark:hover:bg-zinc-900 text-slate-700 dark:text-zinc-350 transition-colors"
                >
                  <Github className="h-4 w-4" /> View Source
                </a>
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-zinc-900 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-xs"
                >
                  Live Sandbox <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
