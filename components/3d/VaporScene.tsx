import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, PerspectiveCamera, Float, MeshDistortMaterial, Text, Center, MeshWobbleMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Add type declarations for Three.js elements in JSX
// Augmenting both global JSX and React.JSX to ensure compatibility with different TypeScript/React versions
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      group: any;
      mesh: any;
      gridHelper: any;
      circleGeometry: any;
      meshBasicMaterial: any;
      canvasTexture: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
      cylinderGeometry: any;
      coneGeometry: any;
      color: any;
      fog: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      group: any;
      mesh: any;
      gridHelper: any;
      circleGeometry: any;
      meshBasicMaterial: any;
      canvasTexture: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
      cylinderGeometry: any;
      coneGeometry: any;
      color: any;
      fog: any;
    }
  }
}

const MovingGrid = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
        meshRef.current.position.z = (state.clock.getElapsedTime() * 10) % 20;
    }
  });

  return (
    <group position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Background Grid */}
      <gridHelper args={[300, 60, 0xff71ce, 0x2c2150]} position={[0, 0, -50]} />
      <gridHelper args={[300, 60, 0x01cdfe, 0x2c2150]} position={[0, 0.1, -50]} />
    </group>
  );
};

const RetroSun = () => {
  return (
    <mesh position={[0, 20, -100]}>
      <circleGeometry args={[40, 64]} />
      <meshBasicMaterial color="#ff71ce">
        <GradientTexture />
      </meshBasicMaterial>
    </mesh>
  );
};

const GradientTexture = () => {
    const canvas = useMemo(() => {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 512;
        const ctx = c.getContext('2d');
        if (ctx) {
            const gradient = ctx.createLinearGradient(0, 0, 0, 512);
            gradient.addColorStop(0, '#ffd319');
            gradient.addColorStop(0.4, '#ff2975');
            gradient.addColorStop(0.8, '#8c1eff');
            gradient.addColorStop(1, '#050314');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 512, 512);
            
            // Add sharper "scanlines" for the sun
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            for(let i=0; i<512; i+=12) {
                const h = 2 + (i/512) * 4; // Lines get thicker towards bottom
                ctx.fillRect(0, i, 512, h);
            }
        }
        return c;
    }, []);

    return <canvasTexture attach="map" args={[canvas]} />;
}

const CheckeredTexture = () => {
    const canvas = useMemo(() => {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');
        if (ctx) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0,0,256,256);
            ctx.fillStyle = '#000000';
            // Draw checks
            for(let y=0; y<2; y++) {
                for(let x=0; x<2; x++) {
                    if ((x+y)%2 === 0) {
                         ctx.fillRect(x*128, y*128, 128, 128);
                    }
                }
            }
        }
        return c;
    }, []);
    return <canvasTexture attach="map" args={[canvas]} wrapS={THREE.RepeatWrapping} wrapT={THREE.RepeatWrapping} repeat={[2, 2]} />;
}

const FloatingCheckeredBox = ({ position }: { position: [number, number, number] }) => {
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh position={position}>
                <boxGeometry args={[3, 3, 3]} />
                <meshStandardMaterial roughness={0.2} metalness={0.1}>
                    <CheckeredTexture />
                </meshStandardMaterial>
            </mesh>
        </Float>
    )
}

const AbstractBust = ({ position }: { position: [number, number, number] }) => {
    // Constructing a low-poly abstract bust using primitives
    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
            <group position={position} rotation={[0, -0.5, 0]} scale={[1.5, 1.5, 1.5]}>
                 {/* Head */}
                 <mesh position={[0, 1.8, 0]}>
                    <sphereGeometry args={[0.9, 32, 32]} />
                    <meshStandardMaterial color="#eeeeee" roughness={0.3} metalness={0.1} />
                 </mesh>
                 {/* Neck */}
                 <mesh position={[0, 0.8, 0]}>
                    <cylinderGeometry args={[0.4, 0.5, 1.2, 32]} />
                    <meshStandardMaterial color="#eeeeee" roughness={0.3} metalness={0.1} />
                 </mesh>
                 {/* Shoulders/Base */}
                 <mesh position={[0, -0.2, 0]}>
                    <cylinderGeometry args={[0.5, 1.2, 1, 4, 1]} />
                     <meshStandardMaterial color="#eeeeee" roughness={0.3} metalness={0.1} />
                 </mesh>
                 <mesh position={[0, -0.8, 0]}>
                    <boxGeometry args={[2.5, 0.5, 1.5]} />
                    <meshStandardMaterial color="#eeeeee" roughness={0.3} metalness={0.1} />
                 </mesh>
                 {/* Slash/Cut effect */}
                 <mesh position={[0.2, 1.8, 0.6]} rotation={[0, 0, 0.5]}>
                    <boxGeometry args={[2, 0.1, 0.5]} />
                    <meshBasicMaterial color="#ff71ce" />
                 </mesh>
            </group>
        </Float>
    )
}

const ClassicColumn = ({ position, scale = 1 }: { position: [number, number, number], scale?: number }) => {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.5, 2]} />
        <meshStandardMaterial color="#d8b4fe" metalness={0.3} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 0.5, 16]} />
        <meshStandardMaterial color="#d8b4fe" metalness={0.3} roughness={0.2} />
      </mesh>
      
      {/* Shaft */}
      <mesh position={[0, 5.5, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 10, 16]} />
        <meshStandardMaterial color="#f3e8ff" metalness={0.1} roughness={0.5} />
      </mesh>
      {/* Neon Ring */}
      <mesh position={[0, 5.5, 0]}>
         <cylinderGeometry args={[0.75, 0.75, 10, 6]} />
         <meshBasicMaterial color="#ff71ce" wireframe opacity={0.2} transparent />
      </mesh>

      {/* Capital */}
      <mesh position={[0, 10.5, 0]}>
        <cylinderGeometry args={[1, 0.7, 0.8, 16]} />
        <meshStandardMaterial color="#d8b4fe" metalness={0.3} roughness={0.2} />
      </mesh>
      <mesh position={[0, 11.2, 0]}>
        <boxGeometry args={[2.2, 0.6, 2.2]} />
        <meshStandardMaterial color="#d8b4fe" metalness={0.3} roughness={0.2} />
      </mesh>
    </group>
  )
}

const WireframePyramid = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if(meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
      <group position={position} ref={meshRef as any}>
         <mesh>
            <coneGeometry args={[3, 4, 4]} />
            <meshBasicMaterial color="#01cdfe" wireframe />
         </mesh>
         <mesh scale={[0.9, 0.9, 0.9]}>
            <coneGeometry args={[3, 4, 4]} />
            <meshBasicMaterial color="#000000" opacity={0.8} transparent />
         </mesh>
      </group>
    </Float>
  )
}

const CyberPalm = ({ position, scale = 1 }: { position: [number, number, number], scale?: number }) => {
    return (
      <group position={position} scale={[scale, scale, scale]}>
         {/* Trunk */}
         <mesh position={[0, 2, 0]} rotation={[0.1, 0, 0]}>
           <cylinderGeometry args={[0.2, 0.3, 4, 7]} />
           <meshStandardMaterial color="#b967ff" roughness={0.5} />
         </mesh>
         <mesh position={[0, 5.5, -0.3]} rotation={[0.2, 0, 0]}>
           <cylinderGeometry args={[0.15, 0.2, 3.5, 7]} />
           <meshStandardMaterial color="#b967ff" roughness={0.5} />
         </mesh>
         {/* Leaves */}
         <group position={[0, 7, -0.8]} rotation={[0.2, 0, 0]}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
               <group key={i} rotation={[0.5, (i * Math.PI * 2) / 6, 0]}>
                   <mesh position={[0, 1, 1]} rotation={[-1, 0, 0]}>
                        <coneGeometry args={[0.5, 3, 3]} />
                        <meshStandardMaterial color="#01cdfe" metalness={0.5} />
                   </mesh>
               </group>
            ))}
         </group>
      </group>
    )
}

const JapaneseText = () => {
    // Removed external font URLs to prevent loading issues. Using default fonts.
    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
             <Center position={[0, 8, -25]}>
                <Text
                    fontSize={4}
                    color="#ff71ce"
                    fillOpacity={0.8}
                >
                    美的
                    <meshBasicMaterial color="#ff71ce" toneMapped={false} />
                </Text>
             </Center>
             <Center position={[0, 5, -25]}>
                <Text
                    fontSize={1.2}
                    color="#01cdfe"
                    letterSpacing={0.2}
                >
                    A E S T H E T I C S
                    <meshBasicMaterial color="#01cdfe" toneMapped={false} />
                </Text>
             </Center>
        </Float>
    )
}

export const VaporScene: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 w-full h-full">
      <Canvas gl={{ antialias: true, toneMapping: THREE.ReinhardToneMapping }}>
        <PerspectiveCamera makeDefault position={[0, 3, 18]} fov={65} />
        
        <color attach="background" args={['#050314']} />
        <fog attach="fog" args={['#050314', 20, 90]} />
        
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#01cdfe" />
        <pointLight position={[-10, 10, -10]} intensity={2} color="#ff71ce" />
        <pointLight position={[0, -5, 10]} intensity={0.5} color="#b967ff" />

        <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={0.5} />
        <Sparkles count={200} scale={[30, 20, 30]} size={4} speed={0.4} opacity={0.5} color="#01cdfe" />
        
        <group>
            <RetroSun />
            <MovingGrid />
            <JapaneseText />
            
            {/* Left Side Composition */}
            <FloatingCheckeredBox position={[-12, 4, -12]} />
            <ClassicColumn position={[-16, -5, -10]} scale={0.8} />
            <ClassicColumn position={[-16, -5, -20]} scale={0.8} />
            
            {/* Right Side Composition */}
            <AbstractBust position={[10, 0, -10]} />
            <ClassicColumn position={[16, -5, -10]} scale={0.8} />
            <ClassicColumn position={[16, -5, -20]} scale={0.8} />
            
            {/* Center Elements */}
            <WireframePyramid position={[0, -1, -5]} />
            
            {/* Palms */}
            <CyberPalm position={[-10, -5, -5]} scale={1.2} />
            <CyberPalm position={[10, -5, -15]} scale={1.5} />
            <CyberPalm position={[-5, -5, -25]} scale={2} />

            {/* Distant floating particles */}
            {Array.from({ length: 30 }).map((_, i) => (
                <mesh key={i} position={[
                    (Math.random() - 0.5) * 60,
                    (Math.random() - 0.5) * 40,
                    (Math.random() - 0.5) * 40 - 20
                ]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color={Math.random() > 0.5 ? '#01cdfe' : '#ff71ce'} wireframe />
                </mesh>
            ))}
        </group>
      </Canvas>
    </div>
  );
};