import { Github, Twitter, Mail, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-game-surface border-t-4 border-white py-12 px-6 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h3 className="font-game text-sm mb-4">CONTACT_INFO</h3>
          <div className="space-y-2 text-gray-400 text-sm">
            <p className="flex items-center gap-2">
              <span className="text-game-primary font-game text-[10px]">EMAIL:</span>
              marcogontay@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <span className="text-game-primary font-game text-[10px]">WHATSAPP:</span>
              +62 811-3839-808
            </p>
          </div>
        </div>

        <div className="text-center md:text-right">
          <p className="font-game text-[8px] text-gray-500">
            © 2026 MARCO_GONTAY V1.0.0<br />
            ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
