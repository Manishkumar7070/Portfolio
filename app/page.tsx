'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

export default function Home() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#0f1423] to-[#0a0e27] overflow-hidden">
      {/* Fixed gradient overlay */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d9ff]/5 via-transparent to-[#141829]/20" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 blur-bg border-b border-[#1e2749]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
          <Link href="/" className="text-xl md:text-2xl font-bold text-[#00d9ff] hover:text-glow transition-all">
            {'<Dev />'}
          </Link>
          <div className="hidden md:flex gap-8">
            <Link href="#projects" className="text-sm text-[#9ca3af] hover:text-[#00d9ff] transition-colors">
              Projects
            </Link>
            <Link href="#about" className="text-sm text-[#9ca3af] hover:text-[#00d9ff] transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-sm text-[#9ca3af] hover:text-[#00d9ff] transition-colors">
              Contact
            </Link>
          </div>
          {/* Mobile menu indicator */}
          <div className="md:hidden flex gap-3">
            <Link href="#projects" className="text-xs text-[#00d9ff] hover:text-glow transition-colors">
              Work
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Projects Section */}
      <Projects />

      {/* About Section */}
      <About />

      {/* Experience Section */}
      <Experience />

      {/* Contact Section */}
      <Contact />
    </main>
  );
}
