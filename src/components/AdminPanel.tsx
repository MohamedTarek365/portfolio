import React, { useState, useEffect } from "react";
import { DatabaseContent, ProjectItem, ArticleItem, CertificateItem } from "../types";
import {
  Lock,
  Unlock,
  Save,
  Trash2,
  Plus,
  RefreshCw,
  Mail,
  Edit3,
  Globe,
  Settings,
  Link2,
  FileText,
  Bookmark,
  TrendingUp,
  Layout,
  CheckCircle,
  Clock
} from "lucide-react";

interface AdminPanelProps {
  db: DatabaseContent;
  setDb: (db: DatabaseContent) => void;
  triggerReload: () => void;
}

export default function AdminPanel({ db, setDb, triggerReload }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeSubTab, setActiveSubTab] = useState("hero-about");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [token, setToken] = useState("");

  // Form states
  const [heroForm, setHeroForm] = useState({ ...db.hero });
  const [aboutForm, setAboutForm] = useState({ ...db.about });
  const [settingsForm, setSettingsForm] = useState({ ...db.settings });
  const [expertiseForm, setExpertiseForm] = useState([...db.expertise]);

  // Projects & Articles managers
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [editingArticle, setEditingArticle] = useState<Partial<ArticleItem> | null>(null);
  const [editingCertificate, setEditingCertificate] = useState<Partial<CertificateItem> | null>(null);

  // Sync state if db updates from outside
  useEffect(() => {
    if (db) {
      setHeroForm({ ...db.hero });
      setAboutForm({ ...db.about });
      setSettingsForm({ ...db.settings });
      setExpertiseForm([...db.expertise]);
    }
  }, [db]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        const data = await res.json();
        setIsAuthenticated(true);
        setToken(data.token);
        localStorage.setItem("admin_tarek_token", data.token);
      } else {
        setAuthError("Incorrect password. Please enter the secure password.");
      }
    } catch (err) {
      setAuthError("Failed to verify authorization.");
    }
  };

  // Attempt auto login
  useEffect(() => {
    const savedToken = localStorage.getItem("admin_tarek_token");
    if (savedToken && savedToken === "mohamed_secret_2026") {
      setIsAuthenticated(true);
      setToken(savedToken);
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setToken("");
    localStorage.removeItem("admin_tarek_token");
  };

  // Generic full save
  const handleSaveAll = async (updatedDb: DatabaseContent) => {
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedDb)
      });
      if (res.ok) {
        setSaveStatus("success");
        setDb(updatedDb);
        triggerReload();
        setTimeout(() => setSaveStatus("idle"), 2500);
      } else {
        setSaveStatus("error");
      }
    } catch (err) {
      setSaveStatus("error");
    }
  };

  // Save Hero / About / Settings tab details
  const saveHeroAboutSettings = () => {
    const nextDb = {
      ...db,
      hero: { ...heroForm },
      about: { ...aboutForm },
      settings: { ...settingsForm },
      expertise: [...expertiseForm]
    };
    handleSaveAll(nextDb);
  };

  // Message manager operations
  const updateMessageStatus = async (messageId: string, action: "read" | "delete") => {
    try {
      const res = await fetch("/api/messages/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ messageId, action, status: "read" })
      });
      if (res.ok) {
        const data = await res.json();
        // Update local db
        setDb({ ...db, messages: data.messages });
        triggerReload();
      }
    } catch (err) {
      console.error("Failed to update message status", err);
    }
  };

  // Save/Create Project
  const handleProjectSave = () => {
    if (!editingProject?.title) return;
    let nextProjects = [...db.projects];
    if (editingProject.id) {
      // Editing existing
      nextProjects = nextProjects.map((p) => (p.id === editingProject.id ? (editingProject as ProjectItem) : p));
    } else {
      // Create new
      const newId = editingProject.title.toLowerCase().replace(/\s+/g, "-");
      const newProj = {
        ...editingProject,
        id: newId,
        imageUrl: editingProject.imageUrl || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800",
        techStack: editingProject.techStack || ["Python", "FastAPI"]
      } as ProjectItem;
      nextProjects.push(newProj);
    }

    handleSaveAll({ ...db, projects: nextProjects });
    setEditingProject(null);
  };

  // Delete Project
  const handleProjectDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const nextProjects = db.projects.filter((p) => p.id !== id);
      handleSaveAll({ ...db, projects: nextProjects });
    }
  };

  // Save/Create Article
  const handleArticleSave = () => {
    if (!editingArticle?.title) return;
    let nextKnowledge = [...db.knowledge];
    if (editingArticle.id) {
      nextKnowledge = nextKnowledge.map((a) => (a.id === editingArticle.id ? (editingArticle as ArticleItem) : a));
    } else {
      const newId = editingArticle.title.toLowerCase().replace(/\s+/g, "-");
      const newArt = {
        ...editingArticle,
        id: newId,
        author: "Mohamed Tarek",
        date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
        readingTime: editingArticle.readingTime || "5 min",
        coverUrl: editingArticle.coverUrl || "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600",
        tags: editingArticle.tags || ["AI", "Automation"]
      } as ArticleItem;
      nextKnowledge.push(newArt);
    }

    handleSaveAll({ ...db, knowledge: nextKnowledge });
    setEditingArticle(null);
  };

  const handleArticleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      const nextKnowledge = db.knowledge.filter((a) => a.id !== id);
      handleSaveAll({ ...db, knowledge: nextKnowledge });
    }
  };

  // Save/Create Certificate
  const handleCertSave = () => {
    if (!editingCertificate?.name) return;
    let nextCerts = [...(db.certificates || [])];
    if (editingCertificate.id) {
      nextCerts = nextCerts.map((c) => (c.id === editingCertificate.id ? (editingCertificate as CertificateItem) : c));
    } else {
      const newId = `cert-${Date.now()}`;
      const newCert = {
        ...editingCertificate,
        id: newId,
        url: editingCertificate.url || "#"
      } as CertificateItem;
      nextCerts.push(newCert);
    }

    handleSaveAll({ ...db, certificates: nextCerts });
    setEditingCertificate(null);
  };

  const handleCertDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      const nextCerts = (db.certificates || []).filter((c) => c.id !== id);
      handleSaveAll({ ...db, certificates: nextCerts });
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="py-24 px-6 max-w-md mx-auto min-h-[70vh] flex flex-col justify-center">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-white flex items-center justify-center mx-auto shadow-xs">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Admin Gateway
            </h2>
            <p className="text-xs text-slate-400 dark:text-zinc-500 font-mono tracking-wider">
              AUTHORIZED ACCESS DEPLOYMENT LOCK
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-400 uppercase">
                Platform Key
              </label>
              <input
                id="admin-password-input"
                type="password"
                required
                placeholder="Enter password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
              />
            </div>

            {authError && <p className="text-xs text-red-500 font-medium">{authError}</p>}

            <button
              id="admin-login-submit"
              type="submit"
              className="w-full py-3 bg-slate-900 text-white dark:bg-white dark:text-zinc-900 rounded-xl text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5"
            >
              Verify Credentials <Unlock className="h-4.5 w-4.5" />
            </button>
          </form>

          <p className="text-[10px] text-center text-slate-400 font-mono leading-relaxed">
            Hint: The developer platform secret is: mohamed_secret_2026
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto min-h-[85vh]">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar Menu */}
        <div className="w-full md:w-64 shrink-0 space-y-4">
          <div className="bg-slate-900 text-white dark:bg-zinc-950 p-5 rounded-2xl border border-slate-800 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Unlock className="h-4.5 w-4.5 text-blue-400" />
              <div>
                <h4 className="text-sm font-bold text-white">Mohamed Tarek</h4>
                <p className="text-[9px] font-mono text-slate-400">SESSION: ACTIVE</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
            >
              Exit
            </button>
          </div>

          <div className="flex flex-col gap-1.5 bg-white dark:bg-zinc-900 p-3 rounded-2xl border border-slate-150 dark:border-zinc-800 shadow-2xs">
            <button
              onClick={() => setActiveSubTab("hero-about")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${
                activeSubTab === "hero-about"
                  ? "bg-slate-100 dark:bg-zinc-850 text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <Layout className="h-4 w-4 shrink-0" /> Hero & About Content
            </button>
            <button
              onClick={() => setActiveSubTab("projects")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${
                activeSubTab === "projects"
                  ? "bg-slate-100 dark:bg-zinc-850 text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <FileText className="h-4 w-4 shrink-0" /> Manage Projects ({db.projects.length})
            </button>
            <button
              onClick={() => setActiveSubTab("articles")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${
                activeSubTab === "articles"
                  ? "bg-slate-100 dark:bg-zinc-850 text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <Bookmark className="h-4 w-4 shrink-0" /> Manage Articles ({db.knowledge.length})
            </button>
            <button
              onClick={() => setActiveSubTab("certs")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${
                activeSubTab === "certs"
                  ? "bg-slate-100 dark:bg-zinc-850 text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <CheckCircle className="h-4 w-4 shrink-0" /> Manage Certificates ({(db.certificates || []).length})
            </button>
            <button
              onClick={() => setActiveSubTab("messages")}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-between ${
                activeSubTab === "messages"
                  ? "bg-slate-100 dark:bg-zinc-850 text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0" /> Form Messages
              </span>
              {db.messages?.filter((m) => m.status === "unread").length > 0 && (
                <span className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold">
                  {db.messages.filter((m) => m.status === "unread").length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Right Main Editor Column */}
        <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-slate-150 dark:border-zinc-800 p-6 md:p-8 shadow-xs">
          {/* Action Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-5 mb-8">
            <div>
              <h3 className="text-xl font-display font-extrabold text-slate-900 dark:text-white">
                Dashboard Management Suite
              </h3>
              <p className="text-xs text-slate-400 dark:text-zinc-500 font-mono tracking-wider uppercase mt-1">
                Subpanel: {activeSubTab.replace("-", " ")}
              </p>
            </div>

            {activeSubTab === "hero-about" && (
              <button
                onClick={saveHeroAboutSettings}
                disabled={saveStatus === "saving"}
                className="px-5 py-2 bg-slate-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center gap-1.5 shrink-0 self-start"
              >
                <Save className="h-4 w-4" />
                {saveStatus === "saving"
                  ? "Saving Changes..."
                  : saveStatus === "success"
                  ? "Changes Saved Live!"
                  : "Deploy Configuration"}
              </button>
            )}
          </div>

          {/* Subpanels */}

          {/* Panel 1: Hero & About Forms */}
          {activeSubTab === "hero-about" && (
            <div className="space-y-8">
              {/* Hero edit section */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-500">
                  1. Hero Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Display Title</label>
                    <input
                      type="text"
                      value={heroForm.title}
                      onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Portrait Image URL</label>
                    <input
                      type="text"
                      value={heroForm.portraitUrl}
                      onChange={(e) => setHeroForm({ ...heroForm, portraitUrl: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-semibold text-slate-400">Hero Subtitle Text</label>
                  <textarea
                    rows={3}
                    value={heroForm.subtitle}
                    onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="available-work"
                    checked={heroForm.availableForWork}
                    onChange={(e) => setHeroForm({ ...heroForm, availableForWork: e.target.checked })}
                    className="rounded border-slate-200 dark:border-zinc-800 text-blue-500 focus:ring-0 cursor-pointer h-4 w-4"
                  />
                  <label htmlFor="available-work" className="text-xs font-semibold text-slate-600 dark:text-zinc-300 cursor-pointer">
                    Display "Available for new engineering projects" badge in header
                  </label>
                </div>
              </div>

              <div className="h-px bg-slate-100 dark:bg-zinc-800/60" />

              {/* About story edit */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-500">
                  2. Biography & Mission Statements
                </h4>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-semibold text-slate-400">Corporate Biography Story</label>
                  <textarea
                    rows={4}
                    value={aboutForm.storyText}
                    onChange={(e) => setAboutForm({ ...aboutForm, storyText: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-semibold text-slate-400">Core Mission Objective</label>
                  <textarea
                    rows={2}
                    value={aboutForm.missionText}
                    onChange={(e) => setAboutForm({ ...aboutForm, missionText: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="h-px bg-slate-100 dark:bg-zinc-800/60" />

              {/* SEO & Social Links */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500">
                  3. Metadata, Search Optimization & Social Integration
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Platform SEO Title</label>
                    <input
                      type="text"
                      value={settingsForm.seo?.title || ""}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seo: { ...settingsForm.seo, title: e.target.value }
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Corporate Email Contact</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks?.email || ""}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          socialLinks: { ...settingsForm.socialLinks, email: e.target.value }
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">LinkedIn Profile URL</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks?.linkedin || ""}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          socialLinks: { ...settingsForm.socialLinks, linkedin: e.target.value }
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-white focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Panel 2: Projects manager */}
          {activeSubTab === "projects" && (
            <div className="space-y-6">
              {editingProject ? (
                <div className="space-y-4 p-5 rounded-2xl border border-slate-150 bg-slate-50/50 dark:border-zinc-800 dark:bg-zinc-950">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                    {editingProject.id ? `Editing: ${editingProject.title}` : "Creating New System"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Title</label>
                      <input
                        type="text"
                        value={editingProject.title || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Category</label>
                      <select
                        value={editingProject.category || "Artificial Intelligence"}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      >
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Automation">Automation</option>
                        <option value="Backend Development">Backend Development</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Cover Image URL</label>
                    <input
                      type="text"
                      value={editingProject.imageUrl || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Quick Description</label>
                    <textarea
                      rows={2}
                      value={editingProject.description || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Problem Description</label>
                    <textarea
                      rows={2}
                      value={editingProject.problem || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Solution Details</label>
                    <textarea
                      rows={2}
                      value={editingProject.solution || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">System Architecture Notes</label>
                    <textarea
                      rows={2}
                      value={editingProject.architecture || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, architecture: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border font-mono text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Business Metrics Outcomes</label>
                    <textarea
                      rows={2}
                      value={editingProject.results || ""}
                      onChange={(e) => setEditingProject({ ...editingProject, results: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                    />
                  </div>

                  <div className="flex items-center gap-3.5 pt-4">
                    <button
                      onClick={handleProjectSave}
                      className="px-4.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
                    >
                      Save Configuration
                    </button>
                    <button
                      onClick={() => setEditingProject(null)}
                      className="px-4.5 py-2 border border-slate-200 dark:border-zinc-800 text-slate-500 text-xs font-semibold rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={() => setEditingProject({})}
                    className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold rounded-xl flex items-center gap-1.5 self-start cursor-pointer hover:bg-slate-800"
                  >
                    <Plus className="h-4 w-4" /> Add New Project
                  </button>

                  <div className="divide-y divide-slate-100 dark:divide-zinc-800 border rounded-2xl overflow-hidden bg-slate-50/20 dark:bg-zinc-950/25">
                    {db.projects.map((p) => (
                      <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.imageUrl}
                            alt=""
                            className="h-10 w-16 object-cover rounded-lg shrink-0 border border-slate-200 dark:border-zinc-800"
                          />
                          <div>
                            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                              {p.title}
                            </h4>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                              {p.category}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingProject(p)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-900"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleProjectDelete(p.id)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Panel 3: Articles manager */}
          {activeSubTab === "articles" && (
            <div className="space-y-6">
              {editingArticle ? (
                <div className="space-y-4 p-5 rounded-2xl border border-slate-150 bg-slate-50/50 dark:border-zinc-850 dark:bg-zinc-950">
                  <h4 className="text-sm font-bold text-slate-850 dark:text-white">
                    {editingArticle.id ? `Editing: ${editingArticle.title}` : "Creating New Technical Publication"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Title</label>
                      <input
                        type="text"
                        value={editingArticle.title || ""}
                        onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Category</label>
                      <input
                        type="text"
                        value={editingArticle.category || "AI"}
                        onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-400">Article Content (Supports Custom Parsed Markdown)</label>
                    <textarea
                      rows={8}
                      placeholder="Write deep dive post here..."
                      value={editingArticle.content || ""}
                      onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border font-sans leading-relaxed"
                    />
                  </div>

                  <div className="flex items-center gap-3.5 pt-4">
                    <button
                      onClick={handleArticleSave}
                      className="px-4.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Save Article
                    </button>
                    <button
                      onClick={() => setEditingArticle(null)}
                      className="px-4.5 py-2 border border-slate-200 dark:border-zinc-800 text-slate-500 text-xs font-semibold rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={() => setEditingArticle({})}
                    className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold rounded-xl flex items-center gap-1.5 self-start cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add New Article
                  </button>

                  <div className="divide-y divide-slate-100 dark:divide-zinc-800 border rounded-2xl overflow-hidden bg-slate-50/20 dark:bg-zinc-950/25">
                    {db.knowledge.map((a) => (
                      <div key={a.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                            {a.title}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                            {a.category} • {a.date}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingArticle(a)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-900"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleArticleDelete(a.id)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Panel 4: Certificates Manager */}
          {activeSubTab === "certs" && (
            <div className="space-y-6">
              {editingCertificate ? (
                <div className="space-y-4 p-5 rounded-2xl border border-slate-150 bg-slate-50/50 dark:border-zinc-850 dark:bg-zinc-950">
                  <h4 className="text-sm font-bold text-slate-850 dark:text-white">
                    {editingCertificate.id ? `Editing Cert: ${editingCertificate.name}` : "Adding Certificate Specs"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Certificate Title</label>
                      <input
                        type="text"
                        value={editingCertificate.name || ""}
                        onChange={(e) => setEditingCertificate({ ...editingCertificate, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-400">Issuer Agency</label>
                      <input
                        type="text"
                        value={editingCertificate.issuer || ""}
                        onChange={(e) => setEditingCertificate({ ...editingCertificate, issuer: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg bg-white dark:bg-zinc-900 border"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4">
                    <button
                      onClick={handleCertSave}
                      className="px-4.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Save Certificate
                    </button>
                    <button
                      onClick={() => setEditingCertificate(null)}
                      className="px-4.5 py-2 border border-slate-200 dark:border-zinc-800 text-slate-500 text-xs font-semibold rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={() => setEditingCertificate({})}
                    className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold rounded-xl flex items-center gap-1.5 self-start cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Certificate
                  </button>

                  <div className="divide-y divide-slate-100 dark:divide-zinc-800 border rounded-2xl overflow-hidden bg-slate-50/20 dark:bg-zinc-950/25">
                    {(db.certificates || []).map((c) => (
                      <div key={c.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                            {c.name}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                            {c.issuer} ({c.date || "2024"})
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingCertificate(c)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-900"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleCertDelete(c.id)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Panel 5: Form messages received */}
          {activeSubTab === "messages" && (
            <div className="space-y-6">
              <div className="space-y-4">
                {(db.messages || []).length === 0 ? (
                  <p className="text-slate-400 text-sm py-8 text-center border rounded-2xl">
                    No corporate client messages received yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {(db.messages || []).map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-5 rounded-2xl border ${
                          msg.status === "unread"
                            ? "bg-blue-50/10 dark:bg-blue-950/5 border-blue-200 dark:border-blue-900/40 shadow-xs"
                            : "bg-white dark:bg-zinc-900 border-slate-150 dark:border-zinc-800"
                        } space-y-3`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                              {msg.status === "unread" && (
                                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse shrink-0" />
                              )}
                              Received {new Date(msg.timestamp).toLocaleString()}
                            </span>
                            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1">
                              Subject: {msg.subject}
                            </h4>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {msg.status === "unread" && (
                              <button
                                onClick={() => updateMessageStatus(msg.id, "read")}
                                className="px-2.5 py-1 text-[10px] uppercase font-bold text-blue-600 hover:text-white bg-blue-50 hover:bg-blue-600 rounded-md transition-colors"
                              >
                                Mark Read
                              </button>
                            )}
                            <button
                              onClick={() => updateMessageStatus(msg.id, "delete")}
                              className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg border border-slate-250 dark:border-zinc-800"
                              aria-label="Delete message"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="text-xs space-y-1 bg-slate-50 dark:bg-zinc-950 p-3 rounded-lg border border-slate-100 dark:border-zinc-850">
                          <p className="text-slate-500 dark:text-zinc-400">
                            Sender: <strong className="text-slate-800 dark:text-zinc-200">{msg.name}</strong> •{" "}
                            {msg.email}
                          </p>
                          {msg.company && (
                            <p className="text-slate-500 dark:text-zinc-400">
                              Company: <strong className="text-slate-800 dark:text-zinc-200">{msg.company}</strong>
                            </p>
                          )}
                        </div>

                        <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap pl-1 pt-1">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
