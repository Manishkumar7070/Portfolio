'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobileRef = useRef(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Check if mobile
    isMobileRef.current = window.innerWidth < 768;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: !isMobileRef.current, alpha: true, powerPreference: 'high-performance' });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(isMobileRef.current ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    camera.position.z = 5;

    // Create floating cubes
    const cubes: THREE.Mesh[] = [];
    const numCubes = isMobileRef.current ? 3 : 5;
    const positions = [
      { x: -3, y: 2, z: 0 },
      { x: 3, y: 2, z: 0 },
      { x: 0, y: -1, z: 0 },
      { x: -1.5, y: -2, z: -1 },
      { x: 1.5, y: -2, z: -1 },
    ];

    positions.slice(0, numCubes).forEach((pos, index) => {
      const geometry = new THREE.BoxGeometry(0.8, 0.8, 0.8);
      const material = new THREE.MeshPhongMaterial({
        color: index % 2 === 0 ? 0x00d9ff : 0x6366f1,
        emissive: index % 2 === 0 ? 0x006b7f : 0x3b3f7f,
        shininess: 100,
        wireframe: index === 0,
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(pos.x, pos.y, pos.z);
      scene.add(cube);
      cubes.push(cube);
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00d9ff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x6366f1, 0.8);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Handle resize
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate and move cubes
      cubes.forEach((cube, index) => {
        cube.rotation.x += 0.003 * (index % 2 === 0 ? 1 : -1);
        cube.rotation.y += 0.005 * (index % 2 === 0 ? 1 : -1);
        cube.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001;
      });

      // Camera follow mouse
      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (mouseY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      cubes.forEach(cube => {
        if (cube.geometry) cube.geometry.dispose();
        if (cube.material) {
          if (Array.isArray(cube.material)) {
            cube.material.forEach(m => m.dispose());
          } else {
            cube.material.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full fixed top-0 left-0 pointer-events-auto"
      style={{ touchAction: 'none' }}
    />
  );
}
