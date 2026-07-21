import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectShowcase from "./components/ProjectShowcase";
import ServicesGrid from "./components/ServicesGrid";
import KnowledgeHub from "./components/KnowledgeHub";
import ResearchSection from "./components/ResearchSection";
import ExpertiseGrid from "./components/ExpertiseGrid";
import AdminPanel from "./components/AdminPanel";
import AskMohamed from "./components/AskMohamed";
import { DatabaseContent } from "./types";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";

// Local skeleton fallback in case backend is loading or fails
const LOCAL_FALLBACK: DatabaseContent = {
  hero: {
    title: "Intelligent Systems. Meaningful Automation.",
    subtitle: "I am Mohamed Tarek, an AI & Automation Engineer dedicated to building high-performance machine learning pipelines, resilient backend APIs, and self-healing automated workflows.",
    availableForWork: true,
    portraitUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    ctaText: "Work With Me",
    secondaryCtaText: "View My Projects"
  },
  about: {
    storyText: "My journey began with a simple curiosity: how can we make software adapt, learn and think? Over the past several years, I have specialized in artificial intelligence and backend engineering.",
    missionText: "To demystify artificial intelligence and build automation systems that treat human attention as a sacred resource.",
    values: [],
    timeline: []
  },
  expertise: [],
  projects: [],
  services: [],
  knowledge: [],
  research: { interests: [], current: [], future: [] },
  certificates: [],
  messages: [],
  settings: {
    seo: {
      title: "Mohamed Tarek | AI & Automation Engineer",
      description: "Official portfolio of Mohamed Tarek",
      keywords: "AI, ML, Automation"
    },
    socialLinks: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      facebook: "https://facebook.com",
      whatsapp: "https://wa.me",
      email: "mohamed@example.com"
    }
  }
};

export default function App() {
  const [db, setDb] = useState<DatabaseContent | null>(null);
  const [activeTab, setActiveTab] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch full data on mount
  const fetchDatabase = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/data");
      if (!res.ok) {
        throw new Error("Failed to pull database from local Express storage");
      }
      const data = await res.json();
      setDb(data);
    } catch (err: any) {
      console.warn("Express backend database not fully online yet, falling back to local dataset", err);
      // fallback to static pre-seeded JSON so page is never broken
      setDb(LOCAL_FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabase();
  }, []);

  // Theme selector syncing with HTML classes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-white">
        <div className="space-y-4 text-center">
          <Loader2 className="h-10 w-10 text-blue-500 animate-spin mx-auto" />
          <div>
            <h3 className="font-display font-bold text-base">Securing System Connection</h3>
            <p className="text-xs text-slate-400 font-mono tracking-wider mt-1 uppercase">Loading Tarek Platform Engine</p>
          </div>
        </div>
      </div>
    );
  }

  // Render active section
  const renderContent = () => {
    if (!db) return null;

    switch (activeTab) {
      case "projects":
        return <ProjectShowcase projects={db.projects} />;
      case "services":
        return <ServicesGrid services={db.services} />;
      case "knowledge":
        return <KnowledgeHub articles={db.knowledge} />;
      case "research":
        return (
          <div className="space-y-12">
            <ResearchSection research={db.research} />
          </div>
        );
      case "admin":
        return (
          <AdminPanel
            db={db}
            setDb={setDb}
            triggerReload={fetchDatabase}
          />
        );
      case "home":
      default:
        return (
          <>
            <Home db={db} setActiveTab={setActiveTab} />
            <ExpertiseGrid expertise={db.expertise} />
            <ProjectShowcase projects={db.projects.slice(0, 3)} />
            <ServicesGrid services={db.services} />
            <ResearchSection research={db.research} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 transition-colors duration-300 flex flex-col justify-between">
      {db && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          availableForWork={db.hero.availableForWork}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      )}

      {/* Main page stage */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {db && (
        <Footer
          socialLinks={db.settings?.socialLinks}
          setActiveTab={setActiveTab}
        />
      )}

      {/* Grounded AI Assistant overlay */}
      <AskMohamed />
    </div>
  );
}
