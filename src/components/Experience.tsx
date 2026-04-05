import { motion } from "motion/react";
import { Briefcase, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

interface ExperienceData {
  title: string;
  company: string;
  location: string;
  description: string;
  color: string;
  order: number;
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceData[]>([
    {
      title: "Seminar Participant",
      company: "Schematics BST",
      location: "Surabaya, Indonesia",
      description: "Participated in the Schematics BST Seminar to learn about technology trends.",
      color: "border-l-game-primary",
      order: 0
    },
    {
      title: "Summer Camp Participant",
      company: "Guangzhou SILC Road",
      location: "Guangzhou, China",
      description: "Participated in the Guangzhou SILC Road Summer Camp.",
      color: "border-l-game-secondary",
      order: 1
    },
    {
      title: "Robotics Member",
      company: "Extracurricular Robotics (Grade 10)",
      location: "Surabaya, Indonesia",
      description: "Active member of the robotics extracurricular during Grade 10.",
      color: "border-l-game-accent",
      order: 2
    }
  ]);

  useEffect(() => {
    const path = "experiences";
    const q = query(collection(db, path), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs.map(doc => doc.data() as ExperienceData);
        setExperiences(data);
      }
    }, (err) => {
      console.error("Firestore Error in Experience:", err);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Briefcase className="w-8 h-8 text-game-secondary" />
          <h2 className="text-2xl font-game">EXPERIENCE</h2>
        </div>

        <div className="space-y-8 relative before:absolute before:left-4 md:before:left-1/2 before:top-0 before:bottom-0 before:w-1 before:bg-game-surface">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-white game-border z-10" />

              <div className="flex-1 ml-12 md:ml-0">
                <div className={`bg-game-surface p-6 game-border border-l-8 ${exp.color}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <h3 className="font-game text-sm text-white">{exp.title}</h3>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-3 h-3" />
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
