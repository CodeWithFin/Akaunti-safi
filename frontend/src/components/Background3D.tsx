import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const atomGroupRef = useRef<THREE.Group | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.035);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Atomic Model
    const atomGroup = new THREE.Group();
    atomGroup.rotation.z = 0.2;
    atomGroup.rotation.x = 0.2;
    atomGroupRef.current = atomGroup;
    scene.add(atomGroup);

    // 1. The Nucleus
    const nucleusGeo = new THREE.IcosahedronGeometry(1.2, 2);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    atomGroup.add(nucleus);

    // 2. Electron Shells / Orbits
    const orbits: THREE.Group[] = [];
    const orbitCount = 3;

    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x444444,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    const electronGeo = new THREE.SphereGeometry(0.15, 8, 8);
    const electronMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    for (let i = 0; i < orbitCount; i++) {
      const orbitGroup = new THREE.Group();

      const radius = 4.5;
      const tube = 0.05;
      const orbitGeo = new THREE.TorusGeometry(radius, tube, 6, 100);
      const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
      orbitGroup.add(orbitMesh);

      const electron = new THREE.Mesh(electronGeo, electronMat);
      electron.position.set(radius, 0, 0);

      const electronPivot = new THREE.Group();
      electronPivot.add(electron);
      orbitGroup.add(electronPivot);

      if (i === 1) {
        orbitGroup.rotation.x = Math.PI / 2;
        orbitGroup.rotation.y = Math.PI / 3;
      } else if (i === 2) {
        orbitGroup.rotation.x = Math.PI / 2;
        orbitGroup.rotation.y = -Math.PI / 3;
      } else {
        orbitGroup.rotation.x = Math.PI / 2;
      }

      (orbitGroup as any).userData = { pivot: electronPivot };
      atomGroup.add(orbitGroup);
      orbits.push(orbitGroup);
    }

    // 3. Outer Probability Cloud
    const cloudGeo = new THREE.SphereGeometry(6, 32, 32);
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.03,
    });
    const cloud = new THREE.Mesh(cloudGeo, cloudMat);
    atomGroup.add(cloud);

    // Scroll Animation
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      },
    });

    // Move to Simulation State (Move Left)
    masterTl
      .to(atomGroup.position, { x: -3.5, z: -2, duration: 2, ease: 'power1.inOut' }, 0)
      .to(atomGroup.rotation, { x: 1, y: 1, duration: 2, ease: 'power1.inOut' }, 0)
      .to(cloud.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 2 }, 0);

    // Hold Left Position
    masterTl.to({}, { duration: 1.5 });

    // Move to Analytics State (Move Center, Zoom)
    masterTl
      .to(atomGroup.position, { x: 0, y: 0, z: 1, duration: 2, ease: 'power1.inOut' })
      .to(atomGroup.rotation, { x: 0, y: 0, z: Math.PI / 2, duration: 2, ease: 'power1.inOut' })
      .to(atomGroup.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 2 });

    // Hold Center
    masterTl.to({}, { duration: 1 });

    // Fade out at bottom
    masterTl
      .to(atomGroup.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 2, ease: 'power2.in' })
      .to(atomGroup.position, { y: 2, duration: 2 }, '<');

    // Render loop
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Continuous gentle rotation
      atomGroup.rotation.y += 0.002;

      // Electron orbit animation
      orbits.forEach((orbitGroup, index) => {
        const pivot = (orbitGroup as any).userData.pivot;
        if (pivot) {
          pivot.rotation.z = elapsedTime * (1.5 + index * 0.5);
        }
      });

      // Nucleus pulse
      const scale = 1 + Math.sin(elapsedTime * 2) * 0.05;
      nucleus.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
      animationFrameRef.current = requestAnimationFrame(tick);
    };

    tick();

    // Responsive
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      if (window.innerWidth < 768) {
        atomGroup.scale.set(0.6, 0.6, 0.6);
      } else {
        atomGroup.scale.set(1, 1, 1);
      }
    };

    window.addEventListener('resize', handleResize);

    if (window.innerWidth < 768) {
      atomGroup.scale.set(0.6, 0.6, 0.6);
    }

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div id="canvas-container" ref={containerRef} className="fixed top-0 left-0 w-full h-screen z-0 outline-none pointer-events-none" />;
}

