import { NAVIGATION, SITE_CONFIG } from "@/lib/content";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black h-12 flex items-center justify-between px-7">
      {/* Left Navigation */}
      <div className="flex items-center gap-7 flex-1">
        <a
          href="#"
          className="text-xs font-normal text-white/70 uppercase tracking-widest hover:text-white transition-colors"
        >
          {NAVIGATION.primary[0].label}
        </a>
        <a
          href="#"
          className="hidden sm:inline text-xs font-normal text-white/70 uppercase tracking-widest hover:text-white transition-colors"
        >
          {NAVIGATION.primary[1].label}
        </a>
      </div>

      {/* Logo */}
      <a
        href="#"
        className="font-serif text-2xl font-normal italic text-white tracking-tight text-center"
      >
        {SITE_CONFIG.name}
      </a>

      {/* Right Navigation */}
      <div className="flex items-center gap-7 flex-1 justify-end">
        <a
          href="#"
          className="hidden sm:inline text-xs font-normal text-white/70 uppercase tracking-widest hover:text-white transition-colors"
        >
          {NAVIGATION.secondary[0].label}
        </a>
        <a
          href="#"
          className="hidden md:inline text-xs font-normal text-white/70 uppercase tracking-widest hover:text-white transition-colors"
        >
          {NAVIGATION.secondary[1].label}
        </a>
        <a
          href={NAVIGATION.cta.href}
          className="bg-white text-black font-medium px-4 py-1.5 rounded-sm text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
        >
          {NAVIGATION.cta.label}
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden ml-4 text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </nav>
  );
}
