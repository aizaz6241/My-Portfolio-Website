import {
  Home,
  Briefcase,
  Code,
  GraduationCap,
  Award,
  Languages,
  Mail,
  Wrench,
} from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Code },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "languages", label: "Languages", icon: Languages },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0, rootMargin: "-50% 0px -50% 0px" }
    );

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[95vw] sm:w-auto">
      <div className="flex items-center gap-1 px-2 p-2 sm:px-4 sm:py-3 rounded-full bg-white/80 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-x-auto no-scrollbar mx-auto w-max max-w-full">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`relative flex-shrink-0 flex items-center gap-2 px-3 py-2 sm:px-4 rounded-full transition-all duration-300 ${
              activeSection === id
                ? "bg-cyan-500/20 text-cyan-400"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5"
            }`}
          >
            <Icon size={18} />
            <span className="text-sm font-medium hidden md:inline">
              {label}
            </span>
            {activeSection === id && (
              <div className="absolute inset-0 rounded-full bg-cyan-500/10 animate-pulse" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
