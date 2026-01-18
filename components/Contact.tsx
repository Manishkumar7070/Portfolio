'use client';

import React from "react"

import { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com',
    color: '#f5f5f5',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    color: '#0a66c2',
  },
  {
    icon: Twitter,
    label: 'Twitter',
    href: 'https://twitter.com',
    color: '#1da1f2',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:manish.kumar@email.com',
    color: '#00d9ff',
  },
];

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative w-full py-24 md:py-32 px-4 md:px-6 z-20">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Get In
            <br />
            <span className="bg-gradient-to-r from-[#00d9ff] via-[#6366f1] to-[#ec4899] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-lg text-[#9ca3af] max-w-2xl mx-auto">
            Interested in collaborating? Let's discuss your project and explore how my full-stack expertise can deliver scalable, high-performance solutions.
          </p>
        </div>

        {/* Form */}
        <div className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto p-8 rounded-2xl border border-[#1e2749] bg-gradient-to-br from-[#141829] to-[#0f1423]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#0a0e27] border border-[#1e2749] text-white placeholder-[#6b7280] focus:border-[#00d9ff] focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#0a0e27] border border-[#1e2749] text-white placeholder-[#6b7280] focus:border-[#00d9ff] focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-white mb-2">Message</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 rounded-lg bg-[#0a0e27] border border-[#1e2749] text-white placeholder-[#6b7280] focus:border-[#00d9ff] focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#6366f1] text-[#0a0e27] font-semibold hover:shadow-[0_0_40px_rgba(0,217,255,0.5)] transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div className={`flex justify-center gap-6 mt-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="p-3 rounded-lg border border-[#1e2749] bg-[#0a0e27] hover:border-[#00d9ff] hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] transition-all duration-300 group"
              >
                <Icon className="w-6 h-6 text-[#9ca3af] group-hover:text-[#00d9ff] transition-colors" />
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-[#1e2749]">
          <p className="text-[#6b7280] text-sm">
            © 2024 Manish Kumar. Full Stack Developer | MERN & .NET Expert. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
