'use client';

import * as THREE from 'three';
import { Suspense, useState, useEffect, useRef } from 'react';
import { useGLTF, Center, Cloud } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';

const MODEL_URL = '/api/model/scene.gltf';

function ThroneModel({ scale }: { scale: number }) {
  const { scene } = useGLTF(MODEL_URL);

  const groupRef = useRef<THREE.Group>(null);

  const isDragging = useRef(false);
  const lastX = useRef(0);

  const targetRotation = useRef(0);
  const currentRotation = useRef(0);

  // ✅ Smooth rotation engine (ONLY ONE)
  useFrame(() => {
    if (!groupRef.current) return;

    currentRotation.current = THREE.MathUtils.lerp(
      currentRotation.current,
      targetRotation.current,
      0.08
    );

    groupRef.current.rotation.y = currentRotation.current;
  });

  // Entrance animation & material fix
  useEffect(() => {
    if (groupRef.current) {
      // Set initial entrance state (relative to parent Center coordinate)
      groupRef.current.position.y = -6; // Start below
      currentRotation.current = Math.PI * 1.5; // Start with a rotation offset
      targetRotation.current = 0; // Return to center

      // Rise up smoothly
      gsap.to(groupRef.current.position, {
        y: 0,
        duration: 3.2,
        ease: 'power3.out',
        delay: 0.2,
      });
    }

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((mat: any) => {
            mat.envMapIntensity = 0;
            mat.needsUpdate = true;
          });
        } else {
          const material = mesh.material as THREE.MeshStandardMaterial;
          if (material) {
            material.envMapIntensity = 0;
            material.needsUpdate = true;
          }
        }
      }
    });
  }, [scene]);

  return (
    <group
      ref={groupRef}
      scale={[scale, scale, scale]}
      dispose={null}

      // =========================
      // 🎮 MOUSE + TOUCH DRAG
      // =========================

      onPointerDown={(e) => {
        isDragging.current = true;
        lastX.current = e.clientX;
      }}

      onPointerUp={() => {
        isDragging.current = false;
      }}

      onPointerLeave={() => {
        isDragging.current = false;
      }}

      onPointerMove={(e) => {
        if (!isDragging.current) return;

        const deltaX = e.clientX - lastX.current;

        // ✅ only update target (NOT direct rotation)
        targetRotation.current += deltaX * 0.005;

        lastX.current = e.clientX;
      }}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

export default function ThreeScene() {
  const [mounted, setMounted] = useState(false);

  const [config, setConfig] = useState({
    posX: 0,
    posY: -2.8,
    posZ: -2.5,
    rotX: 0,
    rotY: 0.15,
    rotZ: 0,
    scale: 1.15,
  });

  useEffect(() => {
    setMounted(true);

    const handleResize = () => {
      const w = window.innerWidth;

      // 📱 Mobile
      if (w < 640) {
        setConfig({
          posX: 0,
          posY: -2.7,
          posZ: 5,
          rotX: 0,
          rotY: -0.05,
          rotZ: 0,
          scale: 2.772,
        });
      }

      // 📟 Tablet
      else if (w < 1024) {
        setConfig({
          posX: -0.1,
          posY: -1.3,
          posZ: 7.5,
          rotX: 0,
          rotY: 0.05,
          rotZ: 0,
          scale: 2.3575,
        });
      }

      // 🖥 Desktop
      else {
        setConfig({
          posX: -0.1,
          posY: -1.3,
          posZ: 7.5,
          rotX: 0,
          rotY: 0.05,
          rotZ: 0,
          scale: 2.3575,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        pointerEvents: 'auto',
        touchAction: 'none', // IMPORTANT for smooth mobile drag
      }}
    >
      <Canvas
        camera={{
          position: [0, 3.5, 18],
          fov: 38,
          near: 0.1,
          far: 5000,
        }}
        dpr={[1, 2]}
        frameloop="always"
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >

        {/* Soft base ambient light */}
        <ambientLight intensity={1.25} />
        <directionalLight
          position={[10, 20, -10]}
          intensity={2.5}
          color="#bcd7ff"
          castShadow
        />

        <pointLight
          position={[0, 2, 6]}
          intensity={3}
          color="#ffcc66"
          distance={25}
        />
        <spotLight
          position={[-10, 5, 10]}
          angle={0.4}
          intensity={2}
          penumbra={1}
          color="#ffffff"
        />

        <Suspense fallback={null}>
          <Center
            top
            position={[
              config.posX,
              config.posY,
              config.posZ,
            ]}
            rotation={[
              config.rotX,
              config.rotY,
              config.rotZ,
            ]}
          >
            <ThroneModel scale={config.scale} />
          </Center>
        </Suspense>

      </Canvas>
    </div>
  );
}