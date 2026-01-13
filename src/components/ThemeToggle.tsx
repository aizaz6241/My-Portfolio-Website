import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-gray-200 dark:border-white/20 shadow-lg hover:bg-gray-100 dark:hover:bg-white/20 transition-all duration-300 group z-50 fixed bottom-20 right-6"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6">
        <Sun
          className={`absolute inset-0 w-6 h-6 text-yellow-400 transition-all duration-500 transform ${
            theme === "dark"
              ? "rotate-90 opacity-0 scale-50"
              : "rotate-0 opacity-100 scale-100"
          }`}
        />
        <Moon
          className={`absolute inset-0 w-6 h-6 text-blue-400 transition-all duration-500 transform ${
            theme === "dark"
              ? "rotate-0 opacity-100 scale-100"
              : "-rotate-90 opacity-0 scale-50"
          }`}
        />
      </div>
    </button>
  );
};

export default ThemeToggle;
