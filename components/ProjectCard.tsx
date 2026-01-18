'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    description: string;
    tags: string[];
    color: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
        style={{ backgroundColor: `${project.color}30` }}
      />

      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-[#141829] to-[#0f1423] border border-[#1e2749] rounded-2xl p-8 hover:border-[#00d9ff] transition-all duration-300">
        {/* Top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
          style={{ backgroundColor: project.color }}
        />

        <div className="flex flex-col h-full">
          {/* Icon/Color indicator */}
          <div
            className="w-12 h-12 rounded-lg mb-6 opacity-20 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: project.color }}
          />

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>

          {/* Description */}
          <p className="text-[#9ca3af] flex-1 mb-6">{project.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-mono rounded-full border border-[#1e2749] text-[#00d9ff] bg-[#00d9ff]/5 hover:bg-[#00d9ff]/10 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2 text-[#00d9ff] group/cta cursor-pointer">
            <span className="font-semibold">Explore Project</span>
            <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-2' : ''}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
