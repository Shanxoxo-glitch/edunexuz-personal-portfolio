import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Environment } from "@react-three/drei";
import { Window } from "../Window";
import { Mic, MicOff, Video, VideoOff, Hand, MessageSquare, Monitor, LogOut } from "lucide-react";
import * as THREE from "three";

// 3D Classroom Scene Components

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[20, 16]} />
      <meshStandardMaterial color="#2a2520" roughness={0.8} />
    </mesh>
  );
}

function Walls() {
  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, 4, -8]} receiveShadow>
        <planeGeometry args={[20, 8]} />
        <meshStandardMaterial color="#1e1a16" />
      </mesh>
      {/* Left wall */}
      <mesh position={[-10, 4, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color="#221e1a" />
      </mesh>
      {/* Right wall */}
      <mesh position={[10, 4, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color="#221e1a" />
      </mesh>
      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8, 0]}>
        <planeGeometry args={[20, 16]} />
        <meshStandardMaterial color="#181614" />
      </mesh>
    </group>
  );
}

function Whiteboard() {
  return (
    <group position={[0, 4.5, -7.9]}>
      {/* Board frame */}
      <mesh>
        <boxGeometry args={[10, 4.5, 0.1]} />
        <meshStandardMaterial color="#3a3530" />
      </mesh>
      {/* Board surface */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[9.6, 4.1]} />
        <meshStandardMaterial color="#1a2a1a" roughness={0.3} />
      </mesh>
      {/* Text on whiteboard */}
      <Text
        position={[-3.5, 1.2, 0.12]}
        fontSize={0.35}
        color="#e8d5c0"
        anchorX="left"
        font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4xD-IQ-PuZJJXxfpAO-Lfjk.woff"
      >
        EduNexuZ — Live Session
      </Text>
      <Text
        position={[-3.5, 0.5, 0.12]}
        fontSize={0.25}
        color="#f0a35a"
        anchorX="left"
      >
        Topic: Introduction to Web3
      </Text>
      <Text
        position={[-3.5, -0.1, 0.12]}
        fontSize={0.2}
        color="#88a088"
        anchorX="left"
      >
        {`• Blockchain fundamentals
• Smart contracts overview  
• DeFi protocols`}
      </Text>
    </group>
  );
}

function Desk({ position, color = "#4a3a2a" }: { position: [number, number, number]; color?: string }) {
  return (
    <group position={position}>
      {/* Desktop surface */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 0.8]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* Legs */}
      {[[-0.6, 0, -0.3], [0.6, 0, -0.3], [-0.6, 0, 0.3], [0.6, 0, 0.3]].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.375, pos[2]]} castShadow>
          <boxGeometry args={[0.05, 0.75, 0.05]} />
          <meshStandardMaterial color="#2a2520" />
        </mesh>
      ))}
    </group>
  );
}

function Chair({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Seat */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.5, 0.05, 0.5]} />
        <meshStandardMaterial color="#333028" />
      </mesh>
      {/* Back */}
      <mesh position={[0, 0.8, -0.22]} castShadow>
        <boxGeometry args={[0.5, 0.7, 0.04]} />
        <meshStandardMaterial color="#333028" />
      </mesh>
      {/* Legs */}
      {[[-0.2, 0, -0.2], [0.2, 0, -0.2], [-0.2, 0, 0.2], [0.2, 0, 0.2]].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.225, pos[2]]}>
          <boxGeometry args={[0.03, 0.45, 0.03]} />
          <meshStandardMaterial color="#1a1816" />
        </mesh>
      ))}
    </group>
  );
}

function StudentAvatar({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (ref.current) {
      // Subtle idle animation
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.05;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[2]) * 0.01;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Head */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <boxGeometry args={[0.35, 0.5, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function TeacherDesk() {
  return (
    <group position={[0, 0, -6]}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[3, 0.08, 1]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.5} />
      </mesh>
      {[[-1.3, 0, -0.4], [1.3, 0, -0.4], [-1.3, 0, 0.4], [1.3, 0, 0.4]].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.425, pos[2]]}>
          <boxGeometry args={[0.06, 0.85, 0.06]} />
          <meshStandardMaterial color="#3a3020" />
        </mesh>
      ))}
      {/* Monitor on desk */}
      <mesh position={[0, 1.3, -0.2]} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.03]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0, 1.3, -0.19]}>
        <planeGeometry args={[0.75, 0.45]} />
        <meshStandardMaterial color="#1a2a3a" emissive="#1a2a3a" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function DustParticles() {
  const ref = useRef<THREE.Points>(null!);
  const count = 200;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = Math.random() * 7 + 0.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      const arr = ref.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001;
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#f0a35a" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

function ClassroomScene() {
  const STUDENT_COLORS = ["#c07040", "#907050", "#b08060", "#a06848", "#8a6050", "#c88060"];
  const deskPositions: [number, number, number][] = [
    [-4, 0, -2], [-1.5, 0, -2], [1.5, 0, -2], [4, 0, -2],
    [-4, 0, 1], [-1.5, 0, 1], [1.5, 0, 1], [4, 0, 1],
    [-4, 0, 4], [-1.5, 0, 4], [1.5, 0, 4], [4, 0, 4],
  ];

  return (
    <>
      <ambientLight intensity={0.3} color="#f0d0a0" />
      <directionalLight position={[5, 8, 3]} intensity={0.6} color="#ffe8c0" castShadow />
      <pointLight position={[0, 7, -6]} intensity={0.8} color="#f0a35a" distance={15} />
      <pointLight position={[-8, 5, 0]} intensity={0.3} color="#a0c0f0" distance={12} />
      <pointLight position={[8, 5, 0]} intensity={0.3} color="#a0c0f0" distance={12} />

      <Floor />
      <Walls />
      <Whiteboard />
      <TeacherDesk />

      {deskPositions.map((pos, i) => (
        <group key={i}>
          <Desk position={pos} />
          <Chair position={[pos[0], 0, pos[2] + 0.7]} />
          {i < 8 && (
            <StudentAvatar
              position={[pos[0], 0, pos[2] + 0.5]}
              color={STUDENT_COLORS[i % STUDENT_COLORS.length]}
            />
          )}
        </group>
      ))}

      <DustParticles />
      <OrbitControls
        makeDefault
        minDistance={3}
        maxDistance={18}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.1}
        target={[0, 3, -2]}
      />
    </>
  );
}

// Chat message component
interface ChatMsg {
  id: number;
  user: string;
  text: string;
  time: string;
}

export function LiveClassroomWindow() {
  const [muted, setMuted] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 1, user: "Alex Chen", text: "Welcome to today's Web3 session!", time: "10:00" },
    { id: 2, user: "System", text: "8 students have joined the classroom", time: "10:01" },
    { id: 3, user: "Jordan", text: "Excited to learn about smart contracts!", time: "10:02" },
  ]);

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages((prev) => [...prev, {
      id: Date.now(),
      user: "You",
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }]);
    setChatInput("");
  };

  return (
    <Window id="classroom">
      <div className="flex h-full" style={{ background: "#0a0a0f" }}>
        {/* 3D Viewport */}
        <div className="flex-1 relative">
          <Suspense fallback={
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: "#0a0a0f" }}>
              <div className="text-center">
                <div className="text-4xl mb-4 animate-pulse">🎓</div>
                <div className="text-amber-400 font-mono text-sm">Loading 3D Classroom...</div>
                <div className="mt-2 w-32 h-1 rounded-full overflow-hidden mx-auto" style={{ background: "#222" }}>
                  <div className="h-full bg-amber-500 animate-pulse rounded-full" style={{ width: "60%" }} />
                </div>
              </div>
            </div>
          }>
            <Canvas
              shadows
              camera={{ position: [0, 6, 10], fov: 50 }}
              style={{ background: "#0a0a0f" }}
            >
              <ClassroomScene />
            </Canvas>
          </Suspense>

          {/* Live badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-400 text-xs font-mono uppercase tracking-wider">Live</span>
            <span className="text-gray-500 text-xs">• 8 participants</span>
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <button
              onClick={() => setMuted(!muted)}
              className={`grid place-items-center h-10 w-10 rounded-full transition-all ${
                muted ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-white/10 text-white border border-white/20"
              }`}
            >
              {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`grid place-items-center h-10 w-10 rounded-full transition-all ${
                !videoOn ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-white/10 text-white border border-white/20"
              }`}
            >
              {videoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setHandRaised(!handRaised)}
              className={`grid place-items-center h-10 w-10 rounded-full transition-all ${
                handRaised ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-white/10 text-white border border-white/20"
              }`}
            >
              <Hand className="h-4 w-4" />
            </button>
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className={`grid place-items-center h-10 w-10 rounded-full transition-all ${
                chatOpen ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-white/10 text-white border border-white/20"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
            </button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <button className="grid place-items-center h-10 w-10 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20">
              <Monitor className="h-4 w-4" />
            </button>
            <button className="grid place-items-center h-10 w-10 rounded-full bg-red-600 text-white hover:bg-red-700">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Chat sidebar */}
        {chatOpen && (
          <div className="w-72 flex flex-col border-l" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(15,15,20,0.95)" }}>
            <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <h3 className="text-white text-sm font-medium">Chat</h3>
            </div>
            <div className="flex-1 overflow-auto p-3 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs font-medium ${msg.user === "You" ? "text-amber-400" : msg.user === "System" ? "text-cyan-400" : "text-gray-300"}`}>
                      {msg.user}
                    </span>
                    <span className="text-[10px] text-gray-600">{msg.time}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{msg.text}</p>
                </div>
              ))}
            </div>
            <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 text-xs rounded-md outline-none"
                  style={{ background: "rgba(255,255,255,0.05)", color: "#e8d5c0", border: "1px solid rgba(255,255,255,0.08)" }}
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-md text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </Window>
  );
}
