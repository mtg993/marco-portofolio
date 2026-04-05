import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Gamepad2, User, Code, Briefcase, Layout } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Header() {
  const location = useLocation();

  const navItems = [
    { name: "PROFILE", path: "/", icon: User },
    { name: "PORTFOLIO", path: "/stats", icon: Code },
  ];

  return (
    <header className="sticky top-0 z-50 bg-game-bg/80 backdrop-blur-md border-b-4 border-white py-4 px-6">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <Gamepad2 className="w-8 h-8 text-game-primary group-hover:rotate-12 transition-transform" />
          <span className="font-game text-sm sm:text-lg tracking-tighter">
            MARCO<span className="text-game-primary">_GONTAY</span>
          </span>
        </Link>

        <ul className="flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  "flex items-center gap-2 font-game text-[10px] hover:text-game-primary transition-colors",
                  location.pathname === item.path ? "text-game-primary" : "text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
