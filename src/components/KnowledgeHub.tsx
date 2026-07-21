import { useState } from "react";
import { ArticleItem } from "../types";
import { BookOpen, Calendar, Clock, Share2, ArrowLeft, Twitter, Linkedin, Link2, Search, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface KnowledgeHubProps {
  articles: ArticleItem[];
}

export default function KnowledgeHub({ articles }: KnowledgeHubProps) {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleShare = (platform: "twitter" | "linkedin" | "copy") => {
    const shareUrl = window.location.href;
    const shareText = `Check out "${selectedArticle?.title}" by Mohamed Tarek:`;

    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, "_blank");
    } else if (platform === "linkedin") {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, "_blank");
    } else {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <section id="knowledge-section" className="py-20 border-t border-slate-100 dark:border-zinc-900 bg-slate-50/30 dark:bg-zinc-950/10">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {!selectedArticle ? (
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-12"
            >
              {/* Header and Controls */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">TECHNICAL ARCHIVE</span>
                    <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
                  </div>
                  <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-[#0A0A0A] dark:text-white mt-2 leading-tight">
                    Knowledge Hub
                  </h2>
                  <p className="text-slate-500 dark:text-zinc-400 mt-4 max-w-xl leading-relaxed text-sm">
                    In-depth manuals, architectural reports, and optimization logs. Written for developers, researchers, and systems thinkers.
                  </p>
                </div>

                {/* Filter and Search Box */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-2.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      id="blog-search"
                      type="text"
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 text-sm rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-850 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 w-full sm:w-60 transition-colors"
                    />
                  </div>

                  {/* Category dropdown/buttons */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase border shrink-0 transition-colors ${
                          selectedCategory === cat
                            ? "bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-zinc-900"
                            : "bg-white border-slate-200 dark:bg-zinc-900 dark:border-zinc-850 text-slate-600 dark:text-zinc-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredArticles.map((art) => (
                  <div
                    id={`blog-item-${art.id}`}
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className="group bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row"
                  >
                    <div className="relative w-full md:w-44 h-48 md:h-auto shrink-0 overflow-hidden bg-slate-100 dark:bg-zinc-950">
                      <img
                        src={art.coverUrl}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center gap-3 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          <span className="text-blue-500">{art.category}</span>
                          <span>•</span>
                          <span>{art.date}</span>
                        </div>

                        <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                          {art.title}
                        </h3>

                        <p className="text-slate-500 dark:text-zinc-400 text-xs mt-3.5 leading-relaxed line-clamp-3">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 mt-6 pt-4 border-t border-slate-50 dark:border-zinc-850/30 text-xs font-mono font-semibold text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-slate-400" /> {art.readingTime}
                        </span>
                        <span className="flex items-center gap-1.5 hover:text-slate-700 dark:hover:text-white transition-colors">
                          <BookOpen className="h-4 w-4 text-slate-400" /> Read Article
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-20 text-slate-400">
                  <p className="text-sm">No articles matched your search filter.</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="article-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-3xl mx-auto"
            >
              {/* Back Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-350 hover:bg-slate-50 dark:hover:bg-zinc-850/50 rounded-xl text-sm font-semibold transition-colors cursor-pointer mb-10"
              >
                <ArrowLeft className="h-4.5 w-4.5" /> Back to hub
              </button>

              {/* Title & metadata */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-blue-600 dark:text-blue-400 font-bold uppercase">
                  <span>{selectedArticle.category}</span>
                  <span>•</span>
                  <span>{selectedArticle.date}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight text-slate-900 dark:text-white">
                  {selectedArticle.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono font-bold text-slate-400 dark:text-zinc-500 border-b border-slate-100 dark:border-zinc-850/80 pb-6">
                  <span>By: {selectedArticle.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" /> {selectedArticle.readingTime} read time
                  </span>
                </div>
              </div>

              {/* Table of Contents Simulation */}
              <div className="my-8 p-5 rounded-xl border border-slate-150 dark:border-zinc-850/80 bg-slate-50/50 dark:bg-zinc-950/20">
                <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 dark:text-zinc-500 uppercase mb-3">
                  TABLE OF CONTENTS
                </h4>
                <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-zinc-400">
                  <li>
                    <a href="#intro" className="hover:text-blue-500 transition-colors">
                      1. Introduction & Background
                    </a>
                  </li>
                  <li>
                    <a href="#core-metrics" className="hover:text-blue-500 transition-colors">
                      2. Design Pitfalls & Production Performance
                    </a>
                  </li>
                  <li>
                    <a href="#conclusion" className="hover:text-blue-500 transition-colors">
                      3. Implementation Takeaways & Architecture Wrap
                    </a>
                  </li>
                </ul>
              </div>

              {/* Article Content Area */}
              <div className="prose dark:prose-invert prose-slate dark:prose-zinc max-w-none text-slate-700 dark:text-zinc-300 space-y-6 mt-8 leading-relaxed">
                {/* Parse the mock markdown titles or lists cleanly */}
                {selectedArticle.content.split("\n").map((line, idx) => {
                  if (line.startsWith("### ")) {
                    return (
                      <h3 key={idx} className="text-xl font-display font-bold text-slate-900 dark:text-white pt-4">
                        {line.replace("### ", "")}
                      </h3>
                    );
                  }
                  if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ")) {
                    return (
                      <div key={idx} className="pl-4 font-semibold text-slate-800 dark:text-zinc-200 mt-2">
                        {line}
                      </div>
                    );
                  }
                  if (line.startsWith("```")) {
                    // Check if it's start or end
                    if (line === "```python" || line === "```") {
                      return null; // Skip code fence wrapper for visual block styling
                    }
                  }
                  // Render python code or standard paragraphs
                  if (line.includes("while ") || line.includes("def ") || line.includes("prepared_model") || line.includes("import ")) {
                    return (
                      <pre key={idx} className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto dark:bg-black border border-slate-850">
                        <code>{line}</code>
                      </pre>
                    );
                  }
                  return <p key={idx}>{line}</p>;
                })}
              </div>

              {/* Article Tags */}
              <div className="flex flex-wrap gap-2 mt-12 pt-6 border-t border-slate-100 dark:border-zinc-850">
                {selectedArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono font-medium px-3 py-1 bg-slate-100 dark:bg-zinc-850 text-slate-600 dark:text-zinc-350 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Share box block */}
              <div className="mt-12 p-6 rounded-2xl bg-slate-900 text-white dark:bg-zinc-950 border border-slate-800 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Enjoyed reading this?</h4>
                  <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5 leading-relaxed">
                    Share these findings with your development team.
                  </p>
                </div>

                <div className="flex items-center gap-3.5 shrink-0">
                  <button
                    onClick={() => handleShare("twitter")}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-750 transition-colors text-xs font-semibold"
                  >
                    <Twitter className="h-4 w-4" /> Twitter
                  </button>
                  <button
                    onClick={() => handleShare("linkedin")}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-750 transition-colors text-xs font-semibold"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </button>
                  <button
                    onClick={() => handleShare("copy")}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-750 transition-colors text-xs font-semibold relative"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400 animate-pulse" /> Copied!
                      </>
                    ) : (
                      <>
                        <Link2 className="h-4 w-4" /> Copy link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
