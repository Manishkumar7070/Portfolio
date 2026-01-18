'use client';

import { useEffect, useState } from 'react';
import { Code2, Database, Zap } from 'lucide-react';

const skills = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'React, TypeScript, Angular, modern JavaScript, responsive design',
  },
  {
    icon: Database,
    title: 'Backend & Databases',
    description: 'Node.js, C#, ASP.NET Framework, SQL, MongoDB, Redis caching',
  },
  {
    icon: Zap,
    title: 'Real-time Systems',
    description: 'WebSocket, REST APIs, ASP.NET Core, microservices architecture',
  },
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="about" className="relative w-full py-24 md:py-32 px-4 md:px-6 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left column - Text */}
          <div className={`${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About
              <br />
              <span className="bg-gradient-to-r from-[#00d9ff] to-[#6366f1] bg-clip-text text-transparent">
                Me
              </span>
            </h2>

            <p className="text-lg text-[#9ca3af] mb-6 leading-relaxed">
              I'm a passionate full-stack developer with expertise across MERN and .NET ecosystems. I specialize in building scalable, high-performance applications with real-time capabilities, robust database design, and seamless user experiences.
            </p>

            <p className="text-lg text-[#9ca3af] mb-8 leading-relaxed">
              My approach combines technical excellence with clean architecture principles. I focus on creating solutions that are not just functional but optimized for performance, maintainability, and scalability. Whether it's crafting responsive frontends or architecting backend systems, I bring full-stack expertise to every project.
            </p>

            <div className="flex flex-wrap gap-3">
              {['React', 'Node.js', 'C#', '.NET', 'TypeScript', 'MongoDB', 'SQL', 'Redis', 'WebSocket', 'ASP.NET'].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-[#1e2749] text-[#00d9ff] bg-[#00d9ff]/5 text-sm font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right column - Skills */}
          <div className={`space-y-6 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="group p-6 rounded-xl border border-[#1e2749] bg-gradient-to-br from-[#141829] to-[#0f1423] hover:border-[#00d9ff] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-[#00d9ff]/10 group-hover:bg-[#00d9ff]/20 transition-colors">
                      <Icon className="w-6 h-6 text-[#00d9ff]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
                      <p className="text-[#9ca3af]">{skill.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
