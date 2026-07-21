import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Briefcase, ChevronRight, Terminal } from "lucide-react";
import { SettingsContent } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  availableForWork: boolean;
  socialLinks?: SettingsContent["socialLinks"];
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  availableForWork,
  darkMode,
  setDarkMode
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "services", label: "Services" },
    { id: "knowledge", label: "Knowledge" },
    { id: "research", label: "Research" },
    { id: "admin", label: "Dashboard", badge: "Admin" }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-slate-100 dark:border-zinc-800 shadow-sm"
          : "bg-white/50 dark:bg-zinc-950/20 backdrop-blur-xs border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Logo / Brand */}
        <button
          id="nav-logo"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3.5 group font-display font-bold text-lg text-slate-900 dark:text-white"
        >
          <div className="h-8.5 w-8.5 rounded-lg bg-[#0A0A0A] dark:bg-white flex items-center justify-center transition-transform group-hover:scale-105 shadow-md">
            <span className="text-white dark:text-zinc-950 font-bold text-xs tracking-tight">MT</span>
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="font-semibold tracking-tight text-lg text-[#0A0A0A] dark:text-white">Mohamed Tarek</span>
            <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
              AI & AUTOMATION
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                id={`nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === item.id
                    ? "text-[#0A0A0A] dark:text-white bg-slate-100 dark:bg-zinc-800"
                    : "text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.label}
                  {item.badge && (
                    <span className="text-[9px] tracking-widest font-mono bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 px-1.5 py-0.2 rounded-full font-bold uppercase">
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-zinc-800" />

          {/* Availability Indicator */}
          {availableForWork && (
            <div
              id="availability-indicator"
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-zinc-900/50 rounded-full border border-slate-200 dark:border-zinc-800 text-[11px] font-medium text-slate-600 dark:text-zinc-300"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              Available for Collaboration
            </div>
          )}

          {/* Theme Toggle & CTA */}
          <div className="flex items-center gap-3">
            <button
              id="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-all hover:bg-slate-50 dark:hover:bg-zinc-800"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            <button
              id="nav-cta"
              onClick={() => handleNavClick("home")}
              className="px-5 py-2.5 bg-blue-600 text-white dark:bg-blue-500 dark:text-white rounded-full text-[14px] font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 shadow-lg shadow-blue-100 dark:shadow-none transition-all hover:scale-102"
            >
              Consultation
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            id="theme-toggle-mobile"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-all"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-dropdown"
          className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800 px-6 py-6 flex flex-col gap-4 shadow-xl"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  activeTab === item.id
                    ? "text-slate-900 dark:text-white bg-slate-100 dark:bg-zinc-800"
                    : "text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span className="flex items-center justify-between">
                  {item.label}
                  {item.badge ? (
                    <span className="text-[10px] tracking-wide font-mono bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 px-2 py-0.5 rounded font-semibold">
                      {item.badge}
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>

          <div className="h-px bg-slate-100 dark:bg-zinc-800 w-full" />

          {availableForWork && (
            <div className="flex items-center gap-2 px-4 py-2 border border-emerald-100 dark:border-emerald-950/30 bg-emerald-50/50 dark:bg-emerald-950/10 rounded-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Available for engineering projects
              </span>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
