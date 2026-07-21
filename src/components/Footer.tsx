import { SettingsContent } from "../types";
import { Github, Linkedin, Facebook, MessageSquare, Terminal } from "lucide-react";

interface FooterProps {
  socialLinks?: SettingsContent["socialLinks"];
  setActiveTab: (tab: string) => void;
}

export default function Footer({ socialLinks, setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-slate-50 dark:bg-zinc-950/40 border-t border-slate-100 dark:border-zinc-900 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand column */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3.5 font-display font-bold text-lg text-slate-900 dark:text-white">
            <div className="h-8.5 w-8.5 rounded-lg bg-[#0A0A0A] dark:bg-white flex items-center justify-center shadow-xs">
              <span className="text-white dark:text-zinc-950 font-bold text-xs tracking-tight">MT</span>
            </div>
            <div className="flex flex-col items-start leading-tight">
              <span className="font-semibold tracking-tight text-lg text-[#0A0A0A] dark:text-white">Mohamed Tarek</span>
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
                AI & AUTOMATION
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-sm mt-2 leading-relaxed">
            Designing and engineering resilient artificial intelligence networks, high-performance backends, and self-healing automated architectures that scale with security.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 dark:text-zinc-500 uppercase">
            Platform Pages
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium text-slate-600 dark:text-zinc-300">
            <li>
              <button onClick={() => handleLinkClick("home")} className="hover:text-blue-500 transition-colors">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("projects")} className="hover:text-blue-500 transition-colors">
                Projects Portfolio
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("services")} className="hover:text-blue-500 transition-colors">
                Services Offered
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("knowledge")} className="hover:text-blue-500 transition-colors">
                Knowledge Hub
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("research")} className="hover:text-blue-500 transition-colors">
                Research Showcase
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 dark:text-zinc-500 uppercase">
            Get in touch
          </h4>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            For projects, speaking engagements, or learning workshops.
          </p>
          <div className="flex items-center gap-3 mt-1">
            {socialLinks?.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-white dark:hover:bg-zinc-900"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {socialLinks?.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-white dark:hover:bg-zinc-900"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {socialLinks?.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-white dark:hover:bg-zinc-900"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            )}
            <button
              onClick={() => handleLinkClick("home")}
              className="p-2 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-white dark:hover:bg-zinc-900"
              aria-label="Contact Form"
            >
              <MessageSquare className="h-4 w-4" />
            </button>
          </div>
          <span className="text-xs text-slate-400 dark:text-zinc-500">
            {socialLinks?.email}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200/60 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-zinc-500">
        <div>
          © {currentYear} Mohamed Tarek. All rights reserved. Designed to grow for the next 10 years.
        </div>
        <div className="flex items-center gap-4">
          <span>Sitemap</span>
          <span>•</span>
          <span>RSS Feed</span>
          <span>•</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
