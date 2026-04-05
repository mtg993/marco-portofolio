import { motion } from "motion/react";
import { Code2, Palette, Globe, Cpu } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

interface SkillData {
  category: string;
  icon: string;
  name: string;
  level: number;
  order: number;
}

interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: number }[];
}

const iconMap: Record<string, any> = {
  Code2,
  Palette,
  Globe,
  Cpu
};

export default function Skills() {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([
    {
      name: "TECHNICAL",
      icon: "Code2",
      skills: [{ name: "Coding Knowledge (Python & C++)", level: 40 }]
    },
    {
      name: "CREATIVE",
      icon: "Palette",
      skills: [{ name: "Canva Designing", level: 60 }]
    },
    {
      name: "COMMUNICATION",
      icon: "Globe",
      skills: [{ name: "English Speaking", level: 90 }]
    }
  ]);

  useEffect(() => {
    const path = "skills";
    const q = query(collection(db, path), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const flatSkills = snapshot.docs.map(doc => doc.data() as SkillData);
        
        // Group by category
        const categories: Record<string, SkillCategory> = {};
        flatSkills.forEach(skill => {
          if (!categories[skill.category]) {
            categories[skill.category] = {
              name: skill.category,
              icon: skill.icon,
              skills: []
            };
          }
          categories[skill.category].skills.push({ name: skill.name, level: skill.level });
        });
        
        setSkillCategories(Object.values(categories));
      }
    }, (err) => {
      console.error("Firestore Error in Skills:", err);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Cpu className="w-8 h-8 text-game-primary" />
          <h2 className="text-2xl font-game">SKILLS</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div 
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-game-surface p-8 game-border border-t-8 border-t-game-primary"
              >
                <div className="flex items-center gap-3 mb-8">
                  <Icon className="w-6 h-6 text-game-primary" />
                  <h3 className="font-game text-sm">{category.name}</h3>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between font-game text-[8px]">
                        <span>{skill.name}</span>
                        <span className="text-game-primary">LVL {Math.floor(skill.level / 10)}</span>
                      </div>
                      <div className="h-3 bg-game-bg game-border p-0.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                          className="h-full bg-game-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
