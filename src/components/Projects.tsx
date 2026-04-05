import { motion } from "motion/react";
import { ExternalLink, FolderCode } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

interface ProjectData {
  title: string;
  description: string;
  image: string;
  link: string;
  order: number;
}

export default function Projects() {
  const [projects, setProjects] = useState<ProjectData[]>([
    {
      title: "Informatic Practical Exam Presentation",
      description: "Presentation about the final informatic project I did",
      image: "/Screenshot 2026-04-05 191032.png",
      link: "#",
      order: 0
    },
    {
      title: "Flores Fauna",
      description: "Game project that me and my groupmates made for the practical exam",
      image: "/Screenshot 2026-04-05 191002.png",
      link: "#",
      order: 1
    }
  ]);

  useEffect(() => {
    const path = "projects";
    const q = query(collection(db, path), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs.map(doc => doc.data() as ProjectData);
        setProjects(data);
      }
    }, (err) => {
      console.error("Firestore Error in Projects:", err);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-20 px-6 bg-game-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <FolderCode className="w-8 h-8 text-game-accent" />
          <h2 className="text-2xl font-game">PROJECTS</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-game-bg game-border overflow-hidden flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-game text-sm mb-4 group-hover:text-game-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex gap-4">
                  <a href={project.link} className="flex-1 game-button text-center flex items-center justify-center gap-2">
                    <ExternalLink className="w-3 h-3" /> LIVE
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
