'use client';

import { useEffect, useState } from 'react';
import Scene from './Scene';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Scene Background */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        <div className={`space-y-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className="inline-block">
            <span className="text-[#00d9ff] text-sm md:text-base font-mono tracking-widest uppercase">
              Full Stack Developer • MERN & .NET Expert
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-balance">
            Manish Kumar
            <br />
            <span className="bg-gradient-to-r from-[#00d9ff] via-[#6366f1] to-[#ec4899] bg-clip-text text-transparent">
              Full Stack Developer
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#9ca3af] max-w-2xl mx-auto leading-relaxed">
            Building scalable applications across MERN and .NET ecosystems. Expertise in real-time systems, database optimization, and immersive web experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="#projects"
              className="px-8 py-3 rounded-lg bg-[#00d9ff] text-[#0a0e27] font-semibold hover:shadow-[0_0_40px_rgba(0,217,255,0.5)] transition-all duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-lg border-2 border-[#00d9ff] text-[#00d9ff] font-semibold hover:bg-[#00d9ff]/10 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
          <ChevronDown className="w-6 h-6 text-[#00d9ff]" />
        </div>
      </div>
    </section>
  );
}
