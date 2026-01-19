'use client';

import { useEffect, useState } from 'react';

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer (MERN)',
    company: 'Intern',
    period: 'June 2025 - September 2025',
    description: 'Leading full-stack development across .NET platforms. Architecting scalable microservices, optimizing database performance, and mentoring junior developers.',
    achievements: ['Architected real-time WebSocket systems', 'Reduced query time by 60%', 'Led team of 4 developers', 'Redis caching optimization'],
  },
  {
    id: 2,
    role: 'Full Stack Developer  (MERN)',
    company: 'Intern',
    period: '2024 - 2025',
    description: 'Developed full-stack applications using ASP.NET Framework and MERN stack. Implemented real-time features using WebSocket and optimized database designs.',
    achievements: ['Built 10+ production applications', '.NET & Node.js expertise', 'Real-time system implementation', 'Database optimization specialist'],
  },
  {
    id: 3,
    role: 'Backend Developer (C# & ASP.NET)',
    company: 'Wipro',
    period: 'Jun 2025 - Sept 2025',
    description: 'Developed robust backend services using C# and ASP.NET Framework. Designed and optimized SQL databases, implemented API solutions and integrations.',
    achievements: ['20+ REST APIs delivered', 'ASP.NET expertise', 'SQL database design', 'Performance optimization'],
  },
];

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('experience');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="experience" className="relative w-full py-24 md:py-32 px-4 md:px-6 z-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience
            <br />
            <span className="bg-gradient-to-r from-[#00d9ff] to-[#6366f1] bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <p className="text-lg text-[#9ca3af] max-w-2xl mx-auto">
            A journey through my professional experience in web development and creative technology
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#00d9ff] via-[#6366f1] to-transparent opacity-30" />

          {/* Experience items */}
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                style={{
                  animationDelay: isVisible ? `${index * 150}ms` : '0ms',
                }}
                className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
              >
                <div
                  className="group cursor-pointer"
                  onClick={() => setExpandedId(expandedId === experience.id ? null : experience.id)}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-[#00d9ff] border-4 border-[#0a0e27] z-10 group-hover:scale-125 transition-transform" />

                  {/* Content container */}
                  <div
                    className={`${index % 2 === 0 ? 'mr-auto pr-8 text-right md:w-5/12' : 'ml-auto pl-8 md:w-5/12'}`}
                  >
                    <div className="p-6 rounded-xl border border-[#1e2749] bg-gradient-to-br from-[#141829] to-[#0f1423] hover:border-[#00d9ff] transition-all duration-300">
                      <div className="flex items-start justify-between mb-2">
                        <div className={index % 2 === 0 ? 'text-left' : 'text-left'}>
                          <h3 className="text-xl font-bold text-white">{experience.role}</h3>
                          <p className="text-[#00d9ff] text-sm font-mono">{experience.company}</p>
                        </div>
                        <span className="text-xs text-[#6b7280] font-mono whitespace-nowrap">{experience.period}</span>
                      </div>

                      <p className="text-[#9ca3af] mb-3">{experience.description}</p>

                      {/* Achievements - expanded view */}
                      {expandedId === experience.id && (
                        <div className="mt-4 pt-4 border-t border-[#1e2749]">
                          <p className="text-sm text-[#6b7280] font-semibold mb-3">Key Achievements:</p>
                          <ul className="space-y-2">
                            {experience.achievements.map((achievement, i) => (
                              <li key={i} className="text-sm text-[#9ca3af] flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00d9ff]" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
