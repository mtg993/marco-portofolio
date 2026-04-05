import { motion } from "motion/react";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";

interface AboutData {
  content: string;
  objective: string;
}

export default function AboutMe() {
  const [data, setData] = useState<AboutData>({
    content: "Hello to whoever is reading this! My name is Marco and let me talk about myself a bit here. I am a student from SMAK Frateran Surabaya and I have been pretty interested on technology as a whole. I have recently been trying to practice coding (I am still bad at it), learning about (still new too it) and other stuff.",
    objective: "Keep trying new stuff, I guess."
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "about", "me"), (snapshot) => {
      setLoading(false);
      if (snapshot.exists()) {
        setData(snapshot.data() as AboutData);
      }
    }, (err) => {
      setLoading(false);
      console.error("Firestore Error in AboutMe:", err);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-20 px-6 bg-game-surface/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Terminal className="w-8 h-8 text-game-primary" />
          <h2 className="text-2xl font-game">ABOUT_ME.EXE</h2>
        </div>

        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
          <p>
            {data.content}
          </p>
          <div className="p-6 bg-game-bg game-border border-game-primary/30">
            <h4 className="font-game text-xs text-game-primary mb-4">CURRENT_OBJECTIVE</h4>
            <p className="text-sm italic">
              "{data.objective}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
