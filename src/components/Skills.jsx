import React from 'react';
import {
  FileCode,
  Braces,
  BadgeCheck,
  Server,
  Database,
  Cloud,
  GitBranch,
  Github,
} from "lucide-react";

const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "HTML5", icon: <FileCode color="#e34c26" /> },
      { name: "CSS3", icon: <FileCode color="#264de4" /> },
      { name: "JavaScript", icon: <Braces color="#f7df1e" /> },
      { name: "TypeScript", icon: <BadgeCheck color="#3178c6" /> },
      { name: "React.js", icon: <BadgeCheck color="#61dafb" /> },
      { name: "Bootstrap", icon: <BadgeCheck color="#7952b3" /> },
      { name: "Tailwind CSS", icon: <BadgeCheck color="#38bdf8" /> },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", icon: <Server color="#3c873a" /> },
      { name: "Express.js", icon: <Server color="#000000" /> },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB", icon: <Database color="#47a248" /> },
      { name: "Firebase", icon: <Cloud color="#ffca28" /> },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: 'Git', icon: <GitBranch color="#f34f29" /> },
      { name: 'GitHub', icon: <Github color="#fff" /> },
    ],
  },
];

const Skills = () => {
    return (
        <section name ="Skills" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-28 flex flex-col justify-center items-center py-12">
            <div className="w-full max-w-7xl px-4">
                <h2 className="text-5xl font-bold text-center text-white mb-16 tracking-tight">
                    Skills
                </h2>
                <div className="flex flex-col gap-16">
                    {skills.map((skill) => (
                        <div key={skill.category} className="w-full">
                            <h3 className="text-3xl font-semibold text-blue-400 mb-8 text-center">
                                {skill.category}
                            </h3>
                            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 justify-items-center">
                                {skill.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex flex-col items-center bg-gray-800 rounded-xl shadow-lg p-6 w-full hover:scale-105 transition-transform duration-300"
                                    >
                                        <span className="mb-3 text-4xl">{item.icon}</span>
                                        <span className="text-gray-200 text-lg font-medium">{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;