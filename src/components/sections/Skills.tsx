import { Wrench, Code, Database, Package } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const skillCategories = [
  {
    title: "IT Support & Systems",
    icon: Wrench,
    skills: [
      "Technical Support (L1/L2)",
      "Windows & Linux Administration",
      "Networking (LAN, WAN, VPN, Wi-Fi)",
      "Hardware & Software Troubleshooting",
      "IT Security Fundamentals",
      "ITIL-based Ticketing",
    ],
  },
  {
    title: "Web & Software Development",
    icon: Code,
    skills: [
      "HTML5, CSS3, JavaScript",
      "React.js",
      "Node.js, Express.js",
      "MongoDB, MySQL",
      "RESTful APIs",
      "MERN Stack",
    ],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    skills: [
      "API Design",
      "Authentication & Authorization",
      "Database Design",
      "CRUD Operations",
      "Performance Optimization",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Package,
    skills: [
      "Git & GitHub",
      "Version Control",
      "Docker",
      "Kubernetes",
      "Google Cloud Platform",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit spanning IT infrastructure, software
            development, and modern web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <RevealOnScroll key={category.title} delay={index * 100}>
              <div className="group p-8 rounded-2xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <category.icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
