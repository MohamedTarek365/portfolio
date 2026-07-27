import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to data store
const DB_PATH = path.join(process.cwd(), "src", "db", "data.json");

// Helper to read database
function readDatabase() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const content = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(content);
    }
  } catch (error) {
    console.error("Error reading database file:", error);
  }
  // Return a fallback skeleton if not found
  return {
    hero: {},
    about: { values: [], timeline: [] },
    expertise: [],
    projects: [],
    services: [],
    knowledge: [],
    research: { interests: [], current: [], future: [] },
    certificates: [],
    messages: [],
    settings: { seo: {}, socialLinks: {} }
  };
}

// Helper to write database
function writeDatabase(data: any) {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing database file:", error);
    return false;
  }
}

// Ensure database file is initialized
readDatabase();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
function adminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader === `Bearer ${ADMIN_TOKEN}`) {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized access" });
  }
}

// API Routes

// Login route
app.post("/api/auth/login", (req, res) => {
  const { password } = req.body;

  if (password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      token: ADMIN_TOKEN ,
    });
  }

  return res.status(401).json({
    success: false,
    error: "Invalid password",
  });
});

// Fetch full data for admin
app.get("/api/data", adminAuth, (req, res) => {
  const db = readDatabase();
  res.json(db);
});
// Fetch needed data for user
app.get("/api/public-data", (req, res) => {
  const db = readDatabase();
  res.json({
    hero: db.hero,
    about: db.about,
    expertise: db.expertise,
    projects: db.projects,
    services: db.services,
    knowledge: db.knowledge,
    research: db.research,
    certificates: db.certificates,

    settings: {
  socialLinks: db.settings?.socialLinks ?? {
    linkedin: "",
    github: "",
    facebook: "",
    whatsapp: "",
    email: "",
  },
},
  });
});

// Update full data
app.post("/api/data", adminAuth, (req, res) => {
  const dbContent = req.body;
  if (!dbContent || typeof dbContent !== "object") {
    res.status(400).json({ error: "Invalid data payload" });
    return;
  }
  const success = writeDatabase(dbContent);
  if (success) {
    res.json({ success: true, message: "Database saved successfully" });
  } else {
    res.status(500).json({ error: "Failed to write database to disk" });
  }
});

app.post("/api/messages", (req, res) => {
  const { name, email, company, subject, message } = req.body;

  // Required fields
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      success: false,
      error: "Name, email and message are required.",
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: "Invalid email address.",
    });
  }

  // Length validation
  if (name.trim().length > 100)
    return res.status(400).json({ success: false, error: "Name is too long." });

  if (subject?.trim().length > 200)
    return res.status(400).json({ success: false, error: "Subject is too long." });

  if (message.trim().length > 3000)
    return res.status(400).json({ success: false, error: "Message is too long." });

  const db = readDatabase();

  const newMessage = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    company: company?.trim() || "",
    subject: subject?.trim() || "No Subject",
    message: message.trim(),
    timestamp: new Date().toISOString(),
    status: "unread",
  };

  db.messages = [...(db.messages || []), newMessage];

  if (!writeDatabase(db)) {
    return res.status(500).json({
      success: false,
      error: "Could not save message.",
    });
  }

  return res.status(201).json({
  success: true,
  message: "Message submitted successfully.",
  id: newMessage.id,
});
});

// Get contact messages
app.get("/api/messages", adminAuth, (req, res) => {
  const db = readDatabase();
  const messages = (db.messages || []).sort(
  (a: any, b: any) =>
    new Date(b.timestamp).getTime() -
    new Date(a.timestamp).getTime()
  );

  res.json(messages);
  res.json(db.messages || []);
});

// Update single message status (read / delete)
app.post("/api/messages/update", adminAuth, (req, res) => {
  const { messageId, status, action } = req.body;
  const db = readDatabase();
  let messages = db.messages || [];

  if (action === "delete") {
    messages = messages.filter((m: any) => m.id !== messageId);
  } else {
    messages = messages.map((m: any) => {
      if (m.id === messageId) {
        return { ...m, status: status || m.status };
      }
      return m;
    });
  }

  db.messages = messages;
  const success = writeDatabase(db);
  if (success) {
    res.json({ success: true, messages });
  } else {
    res.status(500).json({ error: "Failed to update messages list" });
  }
});

// "Ask Mohamed" Grounded AI Chat Assistant Endpoint using @google/genai SDK
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Messages array is required" });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ 
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in the Secrets / Environment variable panel." 
      });
      return;
    }

    // Load dynamic data to ground the assistant
    const db = readDatabase();
    
    // Construct grounding context
    const contextText = `
You are the AI Assistant called "Ask Mohamed" representing Mohamed Tarek, who is a professional AI & Automation Engineer.
Your purpose is to answer user queries using only the ground-truth website content provided below.
Be calm, highly professional, intelligent, helpful, and friendly. Never make up facts (no hallucination) or self-praise unrealistically.

IF the user asks a question that is not covered by the facts below, state politely and honestly that you do not have that information, but offer to help them contact Mohamed directly via the contact form or email (${db.settings?.socialLinks?.email || "mohamed.tarek@example.com"}).

CRITICAL DIRECTIONS:
- Actively recommend matching projects or knowledge hub articles when relevant to the user's question, including their names and summaries!
- Recommend his services (BUILD, CONSULT, TEACH) when they ask about hiring, consultation, workshops, or custom engineering.

MOHAMED TAREK'S BIOGRAPHY & VALUES:
- Biography: ${db.about?.storyText}
- Mission: ${db.about?.missionText}
- Professional Title: AI & Automation Engineer
- Values: ${JSON.stringify(db.about?.values)}
- Career Timeline: ${JSON.stringify(db.about?.timeline)}

EXPERTISES:
${JSON.stringify(db.expertise)}

MOHAMED'S PROJECTS (Use these exact details to recommend/describe his work):
${db.projects.map((p: any) => `- Project "${p.title}" (ID: ${p.id}): Category: ${p.category}. Description: ${p.description}. Problem: ${p.problem}. Solution: ${p.solution}. Tech Stack: ${p.techStack.join(", ")}. Results: ${p.results}`).join("\n")}

SERVICES OFFERED:
${db.services.map((s: any) => `- Service Type "${s.type}" (${s.title}): Description: ${s.subtitle}. Who is it for: ${s.targetAudience}. Included features: ${s.included.join(", ")}. Outcome: ${s.outcome}`).join("\n")}

KNOWLEDGE HUB ARTICLES:
${db.knowledge.map((k: any) => `- Article "${k.title}" (ID: ${k.id}): Category: ${k.category}. Date: ${k.date}. Read Time: ${k.readingTime}. Summary: ${k.summary}`).join("\n")}

RESEARCH INFORMATION:
- Research Interests: ${JSON.stringify(db.research?.interests)}
- Current Research: ${JSON.stringify(db.research?.current)}
- Future Publications: ${JSON.stringify(db.research?.future)}

CONTACT & SOCIAL LINKS:
${JSON.stringify(db.settings?.socialLinks)}
`;

    // Initialize Gemini API client as instructed by gemini-api skill
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });

    // We can use the gemini-3.5-flash model as instructed for basic text/Q&A tasks
    // Format messages for contents parameter
    // The chat.sendMessage or generateContent expects structured format. 
    // Let's pass the context inside systemInstruction and keep the last few messages in history.
    const formattedContents = messages.map((m: any) => {
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: contextText,
        temperature: 0.3, // Keep response structured and focused on the grounding text
      }
    });

    const textResponse = response.text || "I am here to help you learn about Mohamed Tarek's engineering and automation services. How can I assist you today?";
    res.json({ response: textResponse });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ error: error.message || "An error occurred with the Gemini AI service." });
  }
});

// Setup Vite Dev Server / Static Asset serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode serving static dist files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully booted and listening on port ${PORT}`);
  });
}

start();
