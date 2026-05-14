"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, PresentationControls, Environment, ContactShadows, RoundedBox, Html, Sparkles, Text } from "@react-three/drei";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";
import { FileText, Hash, Zap, BarChart, Calendar, Image as ImageIcon } from "lucide-react";
import { FaInstagram, FaFacebookF, FaXTwitter, FaPinterestP, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { useTheme } from "@/context/ThemeContext";

const services = [
  { id: "blog", name: "Blog Generator", icon: FileText, color: "#A855F7", position: [2.5, 4.5, 1.2] as [number, number, number] },
  { id: "hashtag", name: "Hashtag Generator", icon: Hash, color: "#EC4899", position: [3.2, 2.8, 0.6] as [number, number, number] },
  { id: "viral", name: "Viral Hooks", icon: Zap, color: "#F97316", position: [3.8, 1.0, 0] as [number, number, number] },
  { id: "strategy", name: "Content Strategy", icon: BarChart, color: "#3B82F6", position: [3.8, -0.8, -0.5] as [number, number, number] },
  { id: "scheduling", name: "Scheduling", icon: Calendar, color: "#14B8A6", position: [3.2, -2.6, -1] as [number, number, number] },
  { id: "image", name: "AI Image Generator", icon: ImageIcon, color: "#8B5CF6", position: [2.5, -4.5, -1.8] as [number, number, number] },
];

const platforms = [
  { icon: FaFacebookF, color: "#1877F2", pos: [9, 7, 0] as [number, number, number] },
  { icon: FaInstagram, color: "#E4405F", pos: [9, 4.2, 0] as [number, number, number] },
  { icon: FaPinterestP, color: "#BD081C", pos: [9, 1.4, 0] as [number, number, number] },
  { icon: FaXTwitter, color: "#000000", pos: [9, -1.4, 0] as [number, number, number] },
  { icon: FaLinkedinIn, color: "#0A66C2", pos: [9, -4.2, 0] as [number, number, number] },
  { icon: FaYoutube, color: "#FF0000", pos: [9, -7, 0] as [number, number, number] },
];

const contentSnippets = [
  "New Blog Draft...", "Generating Hashtags #AI", "Writing Viral Hooks", "Creating Strategy", "Scheduling Post", "AI Image: Cosmic Nebula", "Analyzing Trends"
];

function FloatingSnippet({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  const snippet = useMemo(() => contentSnippets[Math.floor(Math.random() * contentSnippets.length)], []);
  const speed = useMemo(() => 0.05 + Math.random() * 0.1, []);
  const startPos = useMemo(() => [-15, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5] as [number, number, number], []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x += speed;
      ref.current.position.y += Math.sin(state.clock.elapsedTime + startPos[1]) * 0.01;
      if (ref.current.position.x > 1) {
        ref.current.position.x = startPos[0];
        ref.current.position.y = startPos[1];
      }
      ref.current.scale.setScalar(1 - Math.abs(ref.current.position.x / 15));
    }
  });

  return (
    <group ref={ref} position={startPos}>
      <Html transform distanceFactor={10}>
        <div className="px-3 py-1 rounded bg-white/5 backdrop-blur-md border border-white/10 whitespace-nowrap">
          <span className="text-[10px] font-bold text-white/60 italic">{snippet}</span>
        </div>
      </Html>
    </group>
  );
}

function AIComputer() {
  const meshRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { theme } = useTheme();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.1) * 0.03;
      meshRef.current.position.y = Math.sin(t) * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 5) * 0.05);
      const material = coreRef.current.material as THREE.MeshStandardMaterial;
      if (material) {
        material.emissiveIntensity = 2 + Math.sin(t * 10) * 1;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Mechanical Pedestal */}
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[2.5, 3, 0.8, 32]} />
        <meshStandardMaterial color="#0f172a" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[0, -2.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.08, 16, 100]} />
        <meshBasicMaterial color={theme.primary} />
      </mesh>

      <group ref={meshRef}>
        {/* Computer Case */}
        <RoundedBox args={[3.5, 3.5, 3.5]} radius={0.5} smoothness={4}>
          <meshStandardMaterial color="#1e1b4b" metalness={1} roughness={0.2} transparent opacity={0.9} />
        </RoundedBox>

        {/* Inner Processing Core */}
        <mesh ref={coreRef}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial color={theme.primary} emissive={theme.primary} emissiveIntensity={2} />
        </mesh>
        
        {/* Glass Screen */}
        <mesh position={[0, 0, 1.76]}>
          <planeGeometry args={[2.8, 2.8]} />
          <meshStandardMaterial color="#020617" metalness={1} roughness={0} transparent opacity={0.8} />
          
          {/* Full Screen Dashboard Interface */}
          <Html transform distanceFactor={3.2} position={[0, 0, 0.01]}>
            <div className="w-[340px] h-[340px] flex flex-col bg-[#020617]/90 backdrop-blur-3xl rounded-[2.5rem] border-[6px] border-[#1e1b4b] p-6 shadow-2xl font-sans overflow-hidden relative">
               
               {/* Dashboard Header */}
               <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-red-500" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500" />
                   <div className="w-3 h-3 rounded-full bg-green-500" />
                 </div>
                 <span className="text-xs font-black text-white/40 tracking-[0.2em] uppercase">AI_WORKSPACE</span>
               </div>
               
               {/* Dashboard Grid Body */}
               <div className="flex-1 grid grid-cols-2 gap-4 text-white">
                  {/* Left Column */}
                  <div className="flex flex-col gap-4">
                    {/* Status Card */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 relative overflow-hidden">
                      <div className="text-[10px] text-white/50 font-bold mb-2 uppercase tracking-wider">Current Operation</div>
                      <div className="text-sm font-bold flex items-center gap-2">
                         <div className="w-2.5 h-2.5 rounded-full animate-pulse shadow-[0_0_10px_currentColor]" style={{ background: theme.primary, color: theme.primary }} />
                         Generating Hooks
                      </div>
                    </div>
                    
                    {/* Activity Graph */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex-1 flex flex-col justify-end">
                      <div className="text-[10px] text-white/50 font-bold mb-3 uppercase tracking-wider">Network Load</div>
                      <div className="w-full flex items-end gap-1.5 h-16">
                         {[40, 70, 45, 90, 65, 80, 50, 100].map((h, i) => (
                           <div key={i} className="flex-1 bg-white/20 rounded-t-sm animate-pulse transition-all duration-300" style={{ height: `${h}%`, animationDelay: `${i*0.1}s`, background: i === 7 ? theme.primary : undefined }} />
                         ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="flex flex-col gap-4">
                    {/* Giant Stat Card */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 text-center flex-1 flex flex-col justify-center items-center relative overflow-hidden group">
                      <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity" style={{ background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)` }} />
                      <div className="text-5xl font-black relative z-10" style={{ color: theme.primary, textShadow: `0 0 20px ${theme.primary}80` }}>98<span className="text-2xl text-white/50">%</span></div>
                      <div className="text-[10px] text-white/50 font-bold uppercase mt-2 tracking-wider relative z-10">Viral Probability</div>
                    </div>
                    
                    {/* Tag Cloud */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <div className="text-[10px] text-white/50 font-bold mb-2 uppercase tracking-wider">Keywords</div>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] px-2.5 py-1 bg-white/10 rounded-lg font-medium">#trend</span>
                        <span className="text-[10px] px-2.5 py-1 bg-white/10 rounded-lg font-medium">#viral</span>
                        <span className="text-[10px] px-2.5 py-1 rounded-lg font-bold" style={{ background: `${theme.primary}30`, color: theme.primary }}>#growth</span>
                      </div>
                    </div>
                  </div>
               </div>

               {/* Absolute Ambient Glow */}
               <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full blur-[80px] opacity-20 pointer-events-none" style={{ background: theme.primary }} />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 opacity-5 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8L3N2Zz4=')] mix-blend-overlay" />
            </div>
          </Html>
        </mesh>

        {/* Side Hardware Panels */}
        <mesh position={[1.8, 0, 0]}>
          <boxGeometry args={[0.1, 2, 2.5]} />
          <meshBasicMaterial color={theme.primary} transparent opacity={0.2} />
        </mesh>
        <mesh position={[-1.8, 0, 0]}>
          <boxGeometry args={[0.1, 2, 2.5]} />
          <meshBasicMaterial color={theme.primary} transparent opacity={0.2} />
        </mesh>
      </group>
      
    </group>
  );
}

function EnergyBeam({ start, end, color, delay = 0, offsetZ = 0.5 }: { start: [number, number, number], end: [number, number, number], color: string, delay?: number, offsetZ?: number }) {
  const curve = useMemo(() => {
    const s = new THREE.Vector3(start[0], start[1], start[2] + offsetZ);
    const e = new THREE.Vector3(end[0], end[1], end[2] + offsetZ);
    const midX = (s.x + e.x) / 2;
    return new THREE.CatmullRomCurve3([
      s,
      new THREE.Vector3(midX + 0.5, s.y + 0.2, (s.z + e.z) / 2),
      e,
    ]);
  }, [start, end, offsetZ]);

  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.4 + delay) % 1;
    if (pulseRef.current) {
      const pos = curve.getPointAt(t);
      pulseRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 80, 0.04, 8, false]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
        <pointLight color={color} intensity={5} distance={4} />
      </mesh>
    </group>
  );
}

function ServiceBadge({ service }: { service: any }) {
  return (
    <Float position={service.position} speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <Html transform distanceFactor={6.5}>
        <div 
          className="flex items-center gap-5 px-7 py-5 rounded-[2rem] bg-black/80 backdrop-blur-3xl border border-white/10 text-white shadow-2xl transition-all duration-500 hover:scale-110 cursor-pointer group"
          style={{ boxShadow: `0 15px 35px -5px ${service.color}44` }}
        >
          <div className="p-4 rounded-2xl bg-white/5 transition-transform group-hover:scale-110" style={{ color: service.color }}>
            <service.icon size={32} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 mb-1 leading-none">{service.name.split(' ')[0]}</span>
            <span className="text-xl font-black text-white leading-none whitespace-nowrap">{service.name}</span>
          </div>
        </div>
      </Html>
    </Float>
  );
}

function SocialStack() {
  const { setTheme } = useTheme();

  return (
    <group position={[9, 0, 0]}>
      {platforms.map((platform, i) => (
        <group key={i} position={[0, 7 - i * 2.8, 0]}>
          <Html transform distanceFactor={8} position={[0, 0, 0]} rotation={[0, -0.1, 0]}>
            <div 
              className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-7xl shadow-2xl transition-all duration-500 hover:scale-110 cursor-pointer"
              style={{ background: platform.color, boxShadow: `0 0 60px ${platform.color}aa` }}
              onClick={() => {
                // Precise mapping for full-page immersive backgrounds and cards
                const themeMap: Record<string, { primary: string, secondary: string, card: string }> = {
                  "#1877F2": { primary: "#1877F2", secondary: "#050a14", card: "rgba(24, 119, 242, 0.15)" }, // Facebook
                  "#E4405F": { primary: "#E4405F", secondary: "#14050a", card: "rgba(228, 64, 95, 0.15)" }, // Instagram
                  "#BD081C": { primary: "#BD081C", secondary: "#140205", card: "rgba(189, 8, 28, 0.15)" }, // Pinterest
                  "#000000": { primary: "#FFFFFF", secondary: "#000000", card: "rgba(255, 255, 255, 0.1)" }, // X
                  "#0A66C2": { primary: "#0A66C2", secondary: "#020a14", card: "rgba(10, 102, 194, 0.15)" }, // LinkedIn
                  "#FF0000": { primary: "#FF0000", secondary: "#0f0000", card: "rgba(255, 0, 0, 0.15)" }, // YouTube
                };

                const selection = themeMap[platform.color] || { 
                  primary: platform.color, 
                  secondary: "#020617",
                  card: "rgba(11, 17, 32, 0.7)"
                };
                
                setTheme({
                  primary: selection.primary,
                  glow: `${selection.primary}44`,
                  secondary: selection.secondary,
                  card: selection.card
                });
              }}
            >
              <platform.icon />
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

function ResponsiveScene({ children }: { children: React.ReactNode }) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 15;
  const scale = Math.max(0.5, Math.min(1.0, viewport.width / 13));
  const yPos = isMobile ? 3 : 1; // Move the scene up on smaller screens
  return <group scale={scale} position={[viewport.width / 12, yPos, 0]}>{children}</group>;
}

export default function Hero3D() {
  return (
    <div className="w-full h-[400px] sm:h-[500px] md:h-[750px] lg:h-[850px] relative bg-transparent overflow-hidden">
      <Canvas camera={{ position: [0, 0, 35], fov: 35 }} dpr={[1, 2]} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[-30, 30, 30]} angle={0.15} penumbra={1} intensity={25} color="#818CF8" />
        <spotLight position={[30, 30, 30]} angle={0.15} penumbra={1} intensity={25} color="#C084FC" />

        <ResponsiveScene>
          <PresentationControls
            global
            snap
            rotation={[0, -0.1, 0]}
            polar={[-Math.PI / 10, Math.PI / 10]}
            azimuth={[-Math.PI / 6, Math.PI / 6]}
          >
            <group position={[-5, 0, 0]}>
              <AIComputer />
              <SocialStack />
              
              {services.map((service, i) => (
                <EnergyBeam 
                  key={service.id} 
                  start={[1.8, 0, 0]} 
                  end={service.position} 
                  color={service.color} 
                  delay={i * 0.15}
                  offsetZ={0.5}
                />
              ))}

              {services.map((service, i) => (
                <EnergyBeam 
                  key={`p-${service.id}`} 
                  start={service.position} 
                  end={[9, 7 - i * 2.8, 0]} 
                  color={service.color} 
                  delay={i * 0.2}
                  offsetZ={0.5}
                />
              ))}

              {services.map(service => (
                <ServiceBadge key={service.id} service={service} />
              ))}
            </group>
          </PresentationControls>
        </ResponsiveScene>
        
        <Environment preset="night" />
        <Sparkles count={150} size={3} speed={0.5} opacity={0.4} color="#38BDF8" />
      </Canvas>
    </div>
  );
}
