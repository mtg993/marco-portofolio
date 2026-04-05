import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from "firebase/auth";
import { doc, setDoc, collection, addDoc } from "firebase/firestore";

export default function SeedData() {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const seed = async () => {
    if (!user || user.email !== "marcogontay@gmail.com") {
      setStatus("Unauthorized. Only marcogontay@gmail.com can seed data.");
      return;
    }

    setStatus("Seeding...");
    try {
      // Fetch from SQLite API
      const [about, experiences, projects, skills] = await Promise.all([
        fetch("/api/about").then(res => res.json()),
        fetch("/api/experiences").then(res => res.json()),
        fetch("/api/projects").then(res => res.json()),
        fetch("/api/skills").then(res => res.json())
      ]);

      // Seed About
      const profileData = {
        ...about,
        name: "MARCO",
        lastName: "GONTAY",
        school: "SMAK Frateran Surabaya",
        level: 17,
        hp: 85,
        mp: 92,
        def: 78,
        exp: 64
      };
      await setDoc(doc(db, "about", "me"), profileData);

      // Seed Experiences
      for (let i = 0; i < experiences.length; i++) {
        await addDoc(collection(db, "experiences"), { ...experiences[i], order: i });
      }

      // Seed Projects
      for (let i = 0; i < projects.length; i++) {
        await addDoc(collection(db, "projects"), { ...projects[i], order: i });
      }

      // Seed Skills
      let skillOrder = 0;
      for (const category of skills) {
        for (const skill of category.skills) {
          await addDoc(collection(db, "skills"), {
            category: category.name,
            icon: category.icon,
            name: skill.name,
            level: skill.level,
            order: skillOrder++
          });
        }
      }

      setStatus("Seeding complete! You can now delete the SQLite database.");
    } catch (err) {
      console.error("Seeding failed", err);
      setStatus("Seeding failed. Check console.");
    }
  };

  return (
    <div className="p-20 text-center font-game">
      <h1 className="text-2xl mb-8">DATABASE_MIGRATION.EXE</h1>
      {!user ? (
        <button onClick={login} className="game-button px-8 py-4">LOGIN_WITH_GOOGLE</button>
      ) : (
        <div className="space-y-4">
          <p>Logged in as: {user.email}</p>
          <button onClick={seed} className="game-button px-8 py-4 bg-game-primary text-black">START_MIGRATION</button>
          <p className="mt-4 text-game-accent">{status}</p>
        </div>
      )}
    </div>
  );
}
