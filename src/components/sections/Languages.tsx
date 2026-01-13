import { Languages as LanguagesIcon } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const languages = [
  {
    name: "English",
    level: "Professional Working",
    proficiency: 85,
  },
  {
    name: "Urdu",
    level: "Native",
    proficiency: 100,
  },
  {
    name: "Pashto",
    level: "Native",
    proficiency: 100,
  },
];

export default function Languages() {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      id="languages"
      className="min-h-screen py-20 relative flex items-center"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Languages
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Multilingual communication capabilities for diverse professional
            environments
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {languages.map((language, index) => (
            <RevealOnScroll key={language.name} delay={index * 150}>
              <div className="group relative p-8 rounded-3xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col items-center justify-center text-center">
                <div className="absolute top-4 right-4 p-2 rounded-full bg-cyan-500/5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <LanguagesIcon size={16} />
                </div>

                <div className="relative w-32 h-32 mb-6">
                  {/* Background Circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-200 dark:text-gray-800"
                    />
                    {/* Progress Circle */}
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={circumference}
                      strokeDashoffset={
                        circumference -
                        (language.proficiency / 100) * circumference
                      }
                      strokeLinecap="round"
                      className="text-cyan-500 transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {language.proficiency}%
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {language.name}
                </h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-medium px-4 py-1.5 rounded-full bg-cyan-50 text-sm dark:bg-cyan-500/10">
                  {language.level}
                </p>

                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
