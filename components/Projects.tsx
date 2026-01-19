'use client';

import { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectShowcase from './ProjectShowcase';

const projects = [
  {
    id: 1,
    title: 'CodeArena - Real-time Coding Platform',
    description: 'Full-stack real-time Coding platform with WebSocket integration and database optimization',
    tags: ['Node.js', 'React', 'WebSocket', 'MongoDB'],
    color: '#00d9ff',
    fullDescription: 'Built a scalable real-time chat application using Node.js backend with WebSocket for live messaging, React frontend with Redux state management, and MongoDB for efficient data storage with indexing optimization.',
    github: 'https://github.com/Manishkumarad/CodeArena-',
    demo: 'https://programmingarena.vercel.app/',
  },
  {
    id: 2,
    title: 'Replate - Community Food Redistribution',
    description: 'Node.js & Express.js Framework backend with React frontend, advanced caching with Redis, and payment integration',
    tags: ['Node.js', 'Express.js', 'React', 'Redis', 'Stripe'],
    color: '#6366f1',
    fullDescription: 'Developed a full stack Community Food Redistribution platform User-Based Acess using  Node.js & Express.js Framework for robust backend services, React for dynamic frontend, Redis for session caching and performance optimization, and integrated Stripe for secure payments.',
    github: 'https://github.com/Manishkumar7070/Replate2',
    demo: 'https://replate2.vercel.app/',
  },
  {
    id: 3,
    title: 'Realtime Chat Application',
    description: 'Real-time Chat Application with backend aggregation, optimized queries, and WebSocket updates',
    tags: ['Node.js','Express.js', 'React', 'SQL', 'WebSocket', 'Redis'],
    color: '#ec4899',
    fullDescription: 'Created real-time Chat Application with Node.js/Express backend optimizing complex SQL queries for fast data retrieval, WebSocket connections for live updates, and JavaScript React frontend for type-safe UI components.',
    github: 'https://github.com/Manishkumar7070/RealtimeChatApp',
    demo: 'https://realtimechatapp.vercel.app/',
  },
  {
    id: 4,
    title: 'Microservices Architecture',
    description: 'Multi-service system with ASP.NET Core, API Gateway, and inter-service communication via RabbitMQ',
    tags: ['.NET Core', 'C#', 'Microservices', 'RabbitMQ'],
    color: '#a78bfa',
    fullDescription: 'Architected scalable microservices system using .NET Core with API Gateway pattern, implemented asynchronous communication with RabbitMQ, database per service pattern, and comprehensive logging and monitoring.',
  },
];

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('projects');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="projects" className="relative w-full py-24 md:py-32 px-4 md:px-6 z-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured
            <br />
            <span className="bg-gradient-to-r from-[#00d9ff] via-[#6366f1] to-[#ec4899] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-lg text-[#9ca3af] max-w-2xl mx-auto">
            A collection of innovative projects showcasing immersive 3D experiences and interactive design
          </p>
        </div>

        {/* Featured Project Showcase */}
        {selectedProject && (
          <div className={`mb-20 rounded-2xl overflow-hidden ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <ProjectShowcase
              projectId={selectedProject}
              title={projects[selectedProject - 1]?.title || ''}
              description={projects[selectedProject - 1]?.fullDescription || ''}
            />
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{
                animationDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
              className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'} cursor-pointer`}
              onClick={() => setSelectedProject(project.id)}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
