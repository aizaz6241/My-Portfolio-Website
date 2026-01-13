import { GraduationCap, Calendar, Award } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const education = [
  {
    degree: "Associate Degree in Computer Science",
    institution: "Shah Abdul Latif University",
    year: "Jan 2024 - Dec 2025",
    grade: "4.7 CGPA",
    description:
      "Comprehensive foundation in computer science fundamentals, programming, and system design.",
  },
  {
    degree: "Computer Science Certificate",
    institution: "University Of London",
    year: "May 2025 - Sep 2025",
    grade: "Grade A",
    description:
      "Advanced coursework in algorithms, data structures, and software engineering principles.",
  },
  {
    degree: "MERN Stack Development",
    institution: "Apna College - India",
    year: "July 2023 - Dec 2023",
    grade: "",
    description:
      "Intensive program covering MERN stack, database design, and modern web development practices.",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Pakistan Technical Education Council",
    year: "2022 - 2023",
    grade: "Grade A",
    description:
      "Specialized training in IT infrastructure, networking, and system administration.",
  },
  {
    degree: "Computer Operator",
    institution: "Gov. Technical & Vocational College",
    year: "Jan 2023 - July 2023",
    grade: "",
    description:
      "Strong foundation in sciences with emphasis on analytical thinking and problem-solving.",
  },
];

export default function Education() {
  return (
    <section id="education" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Continuous learning through formal education and specialized
            training programs
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent hidden md:block" />

          <div className="space-y-6">
            {education.map((edu, index) => (
              <RevealOnScroll key={index} delay={index * 100}>
                <div className="relative pl-0 md:pl-20">
                  <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-cyan-500 border-4 border-white dark:border-gray-950 hidden md:block" />

                  <div className="group p-6 rounded-2xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 flex-shrink-0">
                        <GraduationCap size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                              {edu.degree}
                            </h3>
                            <p className="text-cyan-600 dark:text-cyan-400 font-medium">
                              {edu.institution}
                            </p>
                          </div>
                          <div className="flex flex-col items-start md:items-end gap-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium">
                              <Calendar size={12} />
                              {edu.year}
                            </span>
                            {edu.grade && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-medium">
                                <Award size={12} />
                                {edu.grade}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-3">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
