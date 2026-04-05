import { motion } from "motion/react";
import { Shield, Zap, Heart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

interface ProfileData {
  name: string;
  lastName: string;
  school: string;
  level: number;
  hp: number;
  mp: number;
  def: number;
  exp: number;
}

export default function Hero() {
  const [data, setData] = useState<ProfileData>({
    name: "MARCO",
    lastName: "GONTAY",
    school: "SMAK Frateran Surabaya",
    level: 17,
    hp: 85,
    mp: 92,
    def: 78,
    exp: 64
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "about", "me"), (snapshot) => {
      if (snapshot.exists()) {
        const aboutData = snapshot.data();
        // If we have profile specific data in the about doc, use it
        if (aboutData.name) {
          setData(prev => ({ ...prev, ...aboutData }));
        }
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Character Portrait */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative group"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 bg-game-surface game-border overflow-hidden relative">
            <img 
              src="/profile.jpg" 
              alt={`${data.name} ${data.lastName}`} 
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://picsum.photos/seed/student/800/800";
                target.className = "w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500";
              }}
            />
            <div className="absolute inset-0 bg-game-primary/10 group-hover:bg-transparent transition-colors" />
          </div>
          
          {/* Level Badge */}
          <div className="absolute -top-4 -right-4 bg-game-primary text-black font-game text-xs px-4 py-2 game-border">
            LVL. {data.level}
          </div>
        </motion.div>

        {/* Character Stats */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-8"
        >
          <div>
            <h2 className="text-game-primary font-game text-xs mb-2">STUDENT_NAME</h2>
            <h1 className="text-4xl sm:text-6xl font-game leading-tight">
              {data.name} <span className="text-game-secondary">{data.lastName}</span>
            </h1>
            <p className="text-xl text-gray-400 mt-4 font-medium">
              {data.school}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <StatBar icon={Heart} label="HP" color="bg-red-500" value={data.hp} />
            <StatBar icon={Zap} label="MP" color="bg-blue-500" value={data.mp} />
            <StatBar icon={Shield} label="DEF" color="bg-green-500" value={data.def} />
            <StatBar icon={Star} label="EXP" color="bg-yellow-500" value={data.exp} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatBar({ icon: Icon, label, color, value }: { icon: any, label: string, color: string, value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between font-game text-[8px]">
        <div className="flex items-center gap-2">
          <Icon className="w-3 h-3" />
          <span>{label}</span>
        </div>
        <span>{value}/100</span>
      </div>
      <div className="h-4 bg-game-surface game-border p-0.5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}
