'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface ProjectShowcaseProps {
  projectId: number;
  title: string;
  description: string;
}

export default function ProjectShowcase({ projectId, title, description }: ProjectShowcaseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobileRef = useRef(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    isMobileRef.current = window.innerWidth < 768;
    const height = isMobileRef.current ? 400 : 800;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: !isMobileRef.current, alpha: true, powerPreference: 'high-performance' });

    renderer.setSize(window.innerWidth, height);
    renderer.setPixelRatio(isMobileRef.current ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    camera.position.z = 4;

    // Create torus geometry
    const geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16);
    const material = new THREE.MeshPhongMaterial({
      color: projectId === 1 ? 0x00d9ff : projectId === 2 ? 0x6366f1 : 0xec4899,
      emissive: projectId === 1 ? 0x006b7f : projectId === 2 ? 0x3b3f7f : 0x7f2657,
      shininess: 100,
    });

    const torus = new THREE.Mesh(geometry, material);
    scene.add(torus);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(
      projectId === 1 ? 0x00d9ff : projectId === 2 ? 0x6366f1 : 0xec4899,
      1.2
    );
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / 800) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      torus.rotation.x += 0.003;
      torus.rotation.y += 0.005;

      // Interaction
      torus.rotation.x += mouseY * 0.01;
      torus.rotation.y += mouseX * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / 800;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, 800);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [projectId]);

  return (
    <div className="relative w-full h-96 md:h-screen overflow-hidden rounded-2xl">
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 blur-bg">
        <div className="text-center">
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h3>
          <p className="text-lg text-[#9ca3af] max-w-2xl mx-auto mb-8">{description}</p>
          <button className="px-8 py-3 rounded-lg bg-[#00d9ff] text-[#0a0e27] font-semibold hover:shadow-[0_0_40px_rgba(0,217,255,0.5)] transition-all duration-300 inline-flex items-center gap-2">
            <span>View Live Demo</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
