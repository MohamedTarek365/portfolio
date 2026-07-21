import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AskMohamed() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am **Ask Mohamed**, an AI companion trained directly on my professional portfolio, projects, and backend services. I can answer questions about my background, recommend specific articles or projects, and help you understand my services. How can I help you today?"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return;

    setError(null);
    const userMessage = { role: "user" as const, content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      });

      if (!response.ok) {
        throw new Error("Failed to receive response from backend assistant.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected issue occurred. Please check your network and try again.");
    } finally {
      setLoading(false);
    }
  };

  const suggestionChips = [
    "Tell me about DeepSentry AI",
    "What AI services do you offer?",
    "Review my backend architecture?",
    "What are your current research projects?"
  ];

  return (
    <>
      {/* Floating Button */}
      <button
        id="ask-mohamed-toggle"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-slate-900 dark:bg-white text-white dark:text-zinc-900 shadow-2xl flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all group"
        aria-label="Ask Mohamed AI Assistant"
      >
        <Bot className="h-6 w-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
        </span>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <div
            id="ask-mohamed-panel"
            className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-96 sm:h-[550px] z-50 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-slate-150 dark:border-zinc-800 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-900 dark:bg-zinc-950 p-4 flex items-center justify-between text-white border-b border-slate-800 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Sparkles className="h-4.5 w-4.5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Ask Mohamed</h3>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">GROUNDED AI PORTFOLIO AGENT</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Close Chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-zinc-950/20">
              {messages.map((m, index) => (
                <div
                  key={index}
                  className={`flex gap-3 max-w-[85%] ${
                    m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                      m.role === "user"
                        ? "bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-white"
                        : "bg-slate-900 dark:bg-white text-white dark:text-zinc-900"
                    }`}
                  >
                    {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-blue-600 text-white rounded-tr-none"
                        : "bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-100 border border-slate-100 dark:border-zinc-700/50 rounded-tl-none shadow-xs"
                    }`}
                  >
                    {/* Render basic custom bold and bullet styling to keep presentation clean without dependencies */}
                    <div className="whitespace-pre-line">
                      {m.content.split("\n").map((line, i) => {
                        let parsedLine: React.ReactNode = line;
                        // Bold parsing: **text**
                        if (line.includes("**")) {
                          const parts = line.split("**");
                          parsedLine = parts.map((part, index) =>
                            index % 2 === 1 ? <strong key={index} className="font-semibold">{part}</strong> : part
                          );
                        }
                        
                        // Bullet parsing: - bullet or * bullet
                        if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
                          return (
                            <div key={i} className="flex items-start gap-2 ml-2 mt-1">
                              <span className="text-blue-500 shrink-0 mt-1.5">•</span>
                              <span>{parsedLine}</span>
                            </div>
                          );
                        }
                        return <p key={i} className={i > 0 ? "mt-1.5" : ""}>{parsedLine}</p>;
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-3 max-w-[80%] mr-auto items-center">
                  <div className="h-8 w-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-white dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none border border-slate-100 dark:border-zinc-700/50 shadow-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-900/30 rounded-xl flex items-start gap-2.5 text-xs">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-slate-50 dark:bg-zinc-950/20 border-t border-slate-100 dark:border-zinc-850 flex flex-wrap gap-1.5">
                {suggestionChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(chip)}
                    className="text-[11px] font-medium px-2.5 py-1 bg-white dark:bg-zinc-850 border border-slate-200/60 dark:border-zinc-700 rounded-full hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-slate-100 dark:border-zinc-850 bg-white dark:bg-zinc-900 flex items-center gap-2"
            >
              <input
                id="ask-mohamed-input"
                type="text"
                placeholder="Ask Mohamed a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                className="flex-1 bg-slate-50 dark:bg-zinc-850 border border-slate-200/60 dark:border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 transition-colors"
              />
              <button
                id="ask-mohamed-send"
                type="submit"
                disabled={!input.trim() || loading}
                className="h-9 w-9 rounded-full bg-slate-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center hover:bg-slate-850 dark:hover:bg-slate-100 disabled:opacity-50 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
