"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { Rocket } from 'lucide-react';

export const PixelRocketHero = () => {
  const textControls = useAnimation();
  const buttonControls = useAnimation();

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    textControls.start(i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05 + 1.5,
        duration: 1.2,
        ease: [0.2, 0.65, 0.3, 0.9]
      }
    }));
    buttonControls.start({
        opacity: 1,
        transition: { delay: 2.5, duration: 1 }
    });

    return () => {
        document.head.removeChild(link);
    }
  }, [textControls, buttonControls]);

  const headline = "Urban Flow!";
  
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-sky-100 dark:bg-[#070405]" style={{ fontFamily: "'Press Start 2P', system-ui" }}>
      <PixelVoyagerCanvas />
      <HeroNav />
      <div className="relative z-10 text-center px-4 pointer-events-none select-none">
        <h1 className="text-4xl font-bold tracking-tighter text-slate-900 dark:text-white md:text-6xl" style={{ textShadow: '3px 3px 0px #e11d48' }}>
            {headline.split("").map((char, i) => (
                <motion.span key={i} custom={i} initial={{ opacity: 0, y: 50 }} animate={textControls} style={{ display: 'inline-block' }}>
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </h1>
        <motion.p
          custom={headline.length}
          initial={{ opacity: 0, y: 30 }}
          animate={textControls}
          className="mx-auto mt-6 max-w-2xl text-[10px] md:text-xs leading-relaxed text-slate-600 dark:text-zinc-400"
        >
          An AI-powered smart traffic controller. Capture density, prioritize emergency lanes, and clear gridlock in real time.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={buttonControls} className="mt-10 pointer-events-auto">
          <button 
            onClick={() => document.getElementById('solver')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-none border-2 border-slate-800 bg-white px-8 py-4 text-[10px] font-semibold text-slate-800 transition-all hover:bg-slate-200 dark:border-white dark:bg-black dark:text-white dark:hover:bg-white dark:hover:text-black cursor-pointer shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000000]"
          >
            Launch Solver
          </button>
        </motion.div>
      </div>
    </div>
  );
};

const HeroNav = () => {
    return (
        <motion.nav 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1, duration: 1 } }}
            className="absolute top-0 left-0 right-0 z-20 p-6"
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-rose-500" />
                    <span className="text-xs font-bold tracking-wider text-slate-800 dark:text-white">Urban Flow</span>
                </div>
            </div>
        </motion.nav>
    );
};

const PixelVoyagerCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 25;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();
    
    // Add scroll tracking to slide rocket out of viewport
    let currentScrollY = 0;
    const handleScroll = () => {
      currentScrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const isDarkMode = document.documentElement.classList.contains('dark') || 
                       (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
    bloomPass.threshold = 0;
    bloomPass.strength = isDarkMode ? 1.2 : 0.4;
    bloomPass.radius = 0.1;
    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    for (let i = 0; i < 1000; i++) {
        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 100;
        starVertices.push(x, y, z);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const starMaterial = new THREE.PointsMaterial({ color: isDarkMode ? 0xffffff : 0x475569, size: 0.12 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const rocket = new THREE.Group();
    const pixelSize = 0.2;
    const pixelGeo = new THREE.BoxGeometry(pixelSize * 0.95, pixelSize * 0.95, pixelSize * 0.95);
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true }); 
    const wingMat = new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true }); 
    const cockpitMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true });
    
    for(let y=-4; y<5; y++) for(let x=-2; x<3; x++) {
        if(Math.abs(x) === 2 && y > 1) continue;
        const pixel = new THREE.Mesh(pixelGeo, bodyMat);
        pixel.position.set(x * pixelSize, y * pixelSize, 0);
        rocket.add(pixel);
    }
    for(let y=-3; y<-1; y++) for(let x=-4; x<-2; x++) {
        const pixelL = new THREE.Mesh(pixelGeo, wingMat);
        pixelL.position.set(x*pixelSize, y*pixelSize, 0);
        rocket.add(pixelL);
        const pixelR = new THREE.Mesh(pixelGeo, wingMat);
        pixelR.position.set(-x*pixelSize, y*pixelSize, 0);
        rocket.add(pixelR);
    }
    const cockpit = new THREE.Mesh(pixelGeo, cockpitMat);
    cockpit.position.set(0, 3 * pixelSize, pixelSize * 0.5);
    rocket.add(cockpit);
    scene.add(rocket);

    const trailPool: THREE.Mesh[] = [];
    let trailIndex = 0;
    const trailSize = 120;
    const trailGeo = new THREE.BoxGeometry(pixelSize * 1.2, pixelSize * 1.2, pixelSize * 1.2);
    for(let i=0; i<trailSize; i++) {
        const trailMat = new THREE.MeshBasicMaterial({ 
          color: Math.random() > 0.5 ? (isDarkMode ? 0xec4899 : 0xf97316) : (isDarkMode ? 0xa855f7 : 0xeab308),
          transparent: true
        });
        const particle = new THREE.Mesh(trailGeo, trailMat);
        particle.visible = false;
        scene.add(particle);
        trailPool.push(particle);
    }
    
    const coinGroup = new THREE.Group();
    const coinMat = new THREE.MeshBasicMaterial({ color: 0xeab308, transparent: true });
    for(let i=0; i<15; i++) {
        const coin = new THREE.Group();
        for(let p=0; p<12; p++) {
            const pixel = new THREE.Mesh(pixelGeo, coinMat);
            const angle = (p/12) * Math.PI * 2;
            pixel.position.set(Math.cos(angle) * 0.35, Math.sin(angle) * 0.35, 0);
            coin.add(pixel);
        }
        coin.position.set((Math.random() - 0.5) * 35, (Math.random() - 0.5) * 25, (Math.random() - 0.5) * 15);
        coinGroup.add(coin);
    }
    scene.add(coinGroup);

    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
        requestAnimationFrame(animate);
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsedTime = clock.getElapsedTime();

        // 1. Move stars downwards for a moving starfield spaceflight effect
        const positions = starGeometry.attributes.position.array as Float32Array;
        for (let i = 1; i < positions.length; i += 3) {
            positions[i] -= delta * 8.0; // speed of falling stars
            if (positions[i] < -50) {
                positions[i] = 50; // wrap around to top
                positions[i - 1] = (Math.random() - 0.5) * 100; // randomize x
                positions[i + 1] = (Math.random() - 0.5) * 100; // randomize z
            }
        }
        starGeometry.attributes.position.needsUpdate = true;

        // 2. Parallax scroll tracking and smooth opacity calculations
        const scrollOffset = (currentScrollY / window.innerHeight) * 28;
        
        // Define scroll range over which rocket and obstacles fade out (smooth scroll fade)
        const fadeStart = 4.0;
        const fadeEnd = 22.0;
        let opacity = 1.0;
        if (scrollOffset > fadeStart) {
            opacity = Math.max(0, 1.0 - (scrollOffset - fadeStart) / (fadeEnd - fadeStart));
        }

        // Apply dynamic opacity to materials
        bodyMat.opacity = opacity;
        wingMat.opacity = opacity;
        cockpitMat.opacity = opacity;
        coinMat.opacity = opacity;

        // 3. Dynamic Auto-Dodge Calculation: Rocket sways horizontally/vertically to dodge falling obstacles
        let dodgeOffsetX = 0;
        let dodgeOffsetY = 0;

        if (opacity > 0.05) {
            coinGroup.children.forEach((coin) => {
                const coinX = coin.position.x;
                const coinY = coin.position.y + coinGroup.position.y;
                
                const rx = rocket.position.x;
                const ry = rocket.position.y;
                
                const dx = rx - coinX;
                const dy = ry - coinY; // positive if rocket is above coin, negative if coin is above rocket
                
                // If a coin is falling from above (coinY > ry) and gets within vertical reach (coinY - ry < 6.0)
                // and is horizontally aligned (Math.abs(dx) < 2.5):
                if (coinY > ry && (coinY - ry) < 6.0 && Math.abs(dx) < 2.5) {
                    const pushForce = (6.0 - (coinY - ry)) * 0.45; // stronger push as obstacle gets closer
                    if (dx >= 0) {
                        dodgeOffsetX += pushForce; // dodge right
                    } else {
                        dodgeOffsetX -= pushForce; // dodge left
                    }
                    dodgeOffsetY -= pushForce * 0.25; // drop back slightly to create dodging depth
                }
            });
        }

        // Clamp the automatic dodging offsets to keep the rocket naturally centered
        dodgeOffsetX = Math.max(-5.0, Math.min(5.0, dodgeOffsetX));
        dodgeOffsetY = Math.max(-2.0, Math.min(0.0, dodgeOffsetY));

        // Incorporate the dodge offsets into the rocket's target position
        const targetPosition = new THREE.Vector3(
            mouse.x * 16 + dodgeOffsetX, 
            mouse.y * 11 + dodgeOffsetY, 
            0
        );
        
        const targetWithScroll = new THREE.Vector3().copy(targetPosition);
        targetWithScroll.y += scrollOffset;

        rocket.position.lerp(targetWithScroll, 0.05);
        
        // Tilt the rocket based on velocity and dodging forces (roll and yaw)
        rocket.rotation.y = (targetWithScroll.x - rocket.position.x) * 0.08 + (dodgeOffsetX * -0.05);
        rocket.rotation.x = -(targetWithScroll.y - rocket.position.y) * 0.08;
        rocket.rotation.z = (targetWithScroll.x - rocket.position.x) * -0.03 + (dodgeOffsetX * -0.03);

        // Turn off rendering/visibility completely if fully faded
        if (opacity <= 0) {
          rocket.visible = false;
          coinGroup.visible = false;
        } else {
          rocket.visible = true;
          coinGroup.visible = true;
        }

        // Shift coins up on scroll
        coinGroup.position.y = scrollOffset;

        // Generate engine exhaust particles
        if(rocket.visible && opacity > 0.1 && Math.random() > 0.2) {
            const particle = trailPool[trailIndex];
            particle.position.copy(rocket.position);
            particle.position.y -= 0.8;
            particle.position.x += (Math.random() - 0.5) * 0.3;
            particle.scale.setScalar(1);
            particle.visible = true;
            (particle as any).life = 1.0;
            trailIndex = (trailIndex + 1) % trailSize;
        }
        
        trailPool.forEach(p => {
            const particle = p as any;
            if(particle.visible) {
                particle.life -= delta * 2.0;
                particle.scale.setScalar(particle.life);
                particle.position.y -= delta * 12.0; 
                if(particle.life <= 0) {
                    particle.visible = false;
                } else if (particle.material) {
                    (particle.material as any).opacity = particle.life * opacity;
                }
            }
        });

        // Rotate and fall the coins downwards
        coinGroup.children.forEach((coin, i) => {
            coin.rotation.z = elapsedTime * (i % 2 === 0 ? 1.2 : -1.2);
            coin.position.y -= delta * 2.0;
            if (coin.position.y < -20) {
              coin.position.y = 20;
              coin.position.x = (Math.random() - 0.5) * 35;
            }
        });
        
        composer.render();
    };
    animate();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('scroll', handleScroll);
        if (mountRef.current && renderer.domElement) {
          mountRef.current.removeChild(renderer.domElement);
        }
        scene.clear();
        renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none bg-transparent" />;
};
