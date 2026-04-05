import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("portfolio.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS about_me (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    objective TEXT
  );

  CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    company TEXT,
    location TEXT,
    description TEXT,
    color TEXT
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    type TEXT,
    description TEXT,
    tags TEXT,
    image TEXT,
    link TEXT,
    github TEXT
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT,
    icon TEXT,
    name TEXT,
    level INTEGER
  );
`);

// Seed Initial Data if empty
const aboutCount = db.prepare("SELECT count(*) as count FROM about_me").get() as { count: number };
if (aboutCount.count === 0) {
  db.prepare("INSERT INTO about_me (content, objective) VALUES (?, ?)").run(
    "Hello to whoever is reading this! My name is Marco and let me talk about myself a bit here. I am a student from SMAK Frateran Surabaya and I have been pretty interested on technology as a whole. I have recently been trying to practice coding (I am still bad at it), learning about (still new too it) and other stuff.",
    "Keep trying new stuff, I guess. (I am not good at making quotes)"
  );

  const experiences = [
    {
      title: "Schematics BST Seminar",
      company: "Participant",
      location: "Surabaya, ID",
      description: "Participated in the Schematics BST Seminar, gaining insights into current technology trends and industry practices.",
      color: "border-game-primary"
    },
    {
      title: "Guangzhou SILC Road Summer Camp",
      company: "Participant",
      location: "Guangzhou, CN",
      description: "Joined the SILC Road Summer Camp in Guangzhou, engaging in cultural exchange and educational activities.",
      color: "border-game-secondary"
    },
    {
      title: "Extracurricular Robotics",
      company: "Member",
      location: "SMAK Frateran Surabaya",
      description: "Active member of the robotics extracurricular program, learning about hardware assembly and basic programming.",
      color: "border-game-accent"
    }
  ];
  const insertExp = db.prepare("INSERT INTO experiences (title, company, location, description, color) VALUES (?, ?, ?, ?, ?)");
  experiences.forEach(exp => insertExp.run(exp.title, exp.company, exp.location, exp.description, exp.color));

  const projects = [
    {
      title: "Informatic Practical Exam Presentation",
      type: "PRESENTATION",
      description: "Presentation about the final informatic project I did",
      tags: JSON.stringify(["PowerPoint", "Research"]),
      image: "/Screenshot 2026-04-05 191032.png",
      link: "#",
      github: "#"
    },
    {
      title: "Flores Fauna",
      type: "GAME",
      description: "Game project that me and my groupmates made for the practical exam",
      tags: JSON.stringify(["GameDev", "Unity"]),
      image: "/Screenshot 2026-04-05 191002.png",
      link: "#",
      github: "#"
    }
  ];
  const insertProject = db.prepare("INSERT INTO projects (title, type, description, tags, image, link, github) VALUES (?, ?, ?, ?, ?, ?, ?)");
  projects.forEach(p => insertProject.run(p.title, p.type, p.description, p.tags, p.image, p.link, p.github));

  const skills = [
    { category: "TECHNICAL", icon: "Code2", name: "Coding Knowledge (Python & C++)", level: 40 },
    { category: "CREATIVE", icon: "Palette", name: "Canva Designing", level: 60 },
    { category: "COMMUNICATION", icon: "Globe", name: "English Speaking", level: 90 }
  ];
  const insertSkill = db.prepare("INSERT INTO skills (category, icon, name, level) VALUES (?, ?, ?, ?)");
  skills.forEach(s => insertSkill.run(s.category, s.icon, s.name, s.level));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/about", (req, res) => {
    const about = db.prepare("SELECT * FROM about_me LIMIT 1").get();
    res.json(about);
  });

  app.get("/api/experiences", (req, res) => {
    const experiences = db.prepare("SELECT * FROM experiences").all();
    res.json(experiences);
  });

  app.get("/api/projects", (req, res) => {
    const projects = db.prepare("SELECT * FROM projects").all();
    const formattedProjects = projects.map((p: any) => ({
      ...p,
      tags: JSON.parse(p.tags)
    }));
    res.json(formattedProjects);
  });

  app.get("/api/skills", (req, res) => {
    const skills = db.prepare("SELECT * FROM skills").all();
    // Group by category
    const grouped = skills.reduce((acc: any, skill: any) => {
      if (!acc[skill.category]) {
        acc[skill.category] = { name: skill.category, icon: skill.icon, skills: [] };
      }
      acc[skill.category].skills.push({ name: skill.name, level: skill.level });
      return acc;
    }, {});
    res.json(Object.values(grouped as Record<string, any>));
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
