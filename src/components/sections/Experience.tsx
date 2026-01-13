import { Briefcase } from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const experiences = [
  {
    title: "Software Engineer",
    company: "AJ Empires",
    startDate: "Mar 2025",
    endDate: "Dec 2025",
    description:
      "Developed and maintained full-stack applications, collaborated with cross-functional teams to deliver scalable solutions.",
    responsibilities: [
      "Built responsive web applications using React and Node.js",
      "Optimized database queries and API performance",
      "Implemented RESTful APIs and authentication systems",
    ],
    achievements: [
      "Reduced page load time by 40% through optimization",
      "Successfully delivered 5+ major features on schedule",
    ],
    tech: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    title: "Associate Software Developer",
    company: "Relief International",
    startDate: "Feb 2023",
    endDate: "Jan 2024",
    description:
      "Contributed to humanitarian aid software projects, focused on building reliable and accessible applications.",
    responsibilities: [
      "Developed web-based tools for field operations",
      "Collaborated with international teams on project requirements",
      "Maintained and updated legacy systems",
    ],
    achievements: [
      "Improved data collection efficiency by 35%",
      "Enhanced system reliability and uptime",
    ],
    tech: ["JavaScript", "MySQL", "HTML/CSS", "Git"],
  },
  {
    title: "Web Developer",
    company: "Jhpiego",
    startDate: "Aug 2022",
    endDate: "Jan 2023",
    description:
      "Created and maintained web applications for healthcare initiatives, ensuring accessibility and performance.",
    responsibilities: [
      "Designed and developed responsive web interfaces",
      "Integrated third-party APIs for data management",
      "Conducted code reviews and testing",
    ],
    achievements: [
      "Launched 3 major web applications",
      "Improved mobile responsiveness across all platforms",
    ],
    tech: ["React", "REST APIs", "CSS3", "JavaScript"],
  },
  {
    title: "Junior Web Developer",
    company: "SHED",
    startDate: "Feb 2022",
    endDate: "Jul 2022",
    description:
      "Assisted in web development projects, gained hands-on experience with modern web technologies.",
    responsibilities: [
      "Developed frontend components and features",
      "Fixed bugs and improved UI/UX",
      "Participated in agile development processes",
    ],
    achievements: [
      "Completed 50+ bug fixes and feature requests",
      "Contributed to team knowledge sharing",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    title: "IT Support Specialist",
    company: "IHH Humanitarian Relief",
    startDate: "Jul 2021",
    endDate: "Dec 2021",
    description:
      "Provided comprehensive IT support, managed infrastructure, and ensured system reliability.",
    responsibilities: [
      "Resolved L1/L2 technical support tickets",
      "Managed network infrastructure and hardware",
      "Implemented security protocols and best practices",
    ],
    achievements: [
      "Achieved 95% ticket resolution rate",
      "Reduced system downtime by 30%",
    ],
    tech: ["Windows Server", "Networking", "ITIL", "Active Directory"],
  },
  {
    title: "IT Support Assistant",
    company: "World Health Organization (WHO)",
    startDate: "Dec 2020",
    endDate: "May 2021",
    description:
      "Supported IT operations for a global health organization, maintained critical systems and infrastructure.",
    responsibilities: [
      "Provided first-line technical support",
      "Assisted with system upgrades and migrations",
      "Maintained IT documentation and procedures",
    ],
    achievements: [
      "Supported 200+ users across multiple locations",
      "Improved response time for critical issues",
    ],
    tech: ["Windows", "Linux", "Ticketing Systems", "Remote Support"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Work Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A track record of delivering impactful solutions across IT support
            and software development
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <RevealOnScroll key={index} delay={index * 200}>
                <div className="relative pl-0 md:pl-20">
                  <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-cyan-500 border-4 border-white dark:border-gray-950 hidden md:block" />

                  <div className="group p-8 rounded-2xl bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                        <Briefcase size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                          <p className="text-cyan-400 font-medium">
                            {exp.company}
                          </p>
                          <span className="hidden sm:inline text-gray-600">
                            •
                          </span>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {exp.startDate} – {exp.endDate}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {exp.description}
                    </p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Key Responsibilities:
                        </h4>
                        <ul className="space-y-1">
                          {exp.responsibilities.map((resp, i) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                            >
                              <span className="text-cyan-400 mt-1">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Key Achievements:
                        </h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                            >
                              <span className="text-cyan-400 mt-1">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400 text-xs font-medium border border-cyan-200 dark:border-cyan-500/20"
                          >
                            {tech}
                          </span>
                        ))}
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
