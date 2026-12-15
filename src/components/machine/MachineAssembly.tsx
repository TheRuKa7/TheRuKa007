"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMachineStore } from "@/store/machine-store";
import { STATIONS } from "@/content/stations";
import { dampValue } from "@/engine/motion-director";
import {
  buildSignalRoutes,
  createSignalPulseShader,
  stationToProgress,
} from "@/engine/signal-engine";
import { stepSceneCamera, type CameraRigState } from "@/engine/scene-director";
import { audioEngine } from "@/engine/audio-engine";
import type { ForkChoice, StationId } from "@/types/portfolio";

interface MachineAssemblyProps {
  enableParallax: boolean;
  signalSegments: number;
  shadows: boolean;
}

const FORK_ANGLES: Record<ForkChoice, number> = {
  continue: -0.58,
  clarify: 0,
  escalate: 0.58,
};

export function MachineAssembly({
  enableParallax,
  signalSegments,
  shadows,
}: MachineAssemblyProps) {
  const { camera, pointer } = useThree();

  const theme = useMachineStore((s) => s.theme);
  const isNight = theme === "night";

  const rigRef = useRef<CameraRigState>({
    position: new THREE.Vector3(-0.2, 2.8, 4.8),
    lookAt: new THREE.Vector3(-0.3, 0.65, 0.2),
  });

  const gateArmRef = useRef<THREE.Group>(null);
  const forkPaddleRef = useRef<THREE.Group>(null);
  const exchangeDrumRef = useRef<THREE.Mesh>(null);
  const signalRingRef = useRef<THREE.Mesh>(null);
  const signalOrbRef = useRef<THREE.Mesh>(null);
  const mainTubeRef = useRef<THREE.Mesh>(null);
  const workshopGroupRef = useRef<THREE.Group>(null);

  const routes = useMemo(() => buildSignalRoutes(), []);
  const mainTubeGeo = useMemo(
    () => new THREE.TubeGeometry(routes.curve, signalSegments, 0.036, 10, false),
    [routes, signalSegments]
  );

  const forkGeos = useMemo(
    () => ({
      continue: new THREE.TubeGeometry(
        routes.forkBranchCurves.continue,
        24,
        0.022,
        8,
        false
      ),
      clarify: new THREE.TubeGeometry(
        routes.forkBranchCurves.clarify,
        24,
        0.022,
        8,
        false
      ),
      escalate: new THREE.TubeGeometry(
        routes.forkBranchCurves.escalate,
        24,
        0.022,
        8,
        false
      ),
    }),
    [routes]
  );

  const pulseMat = useMemo(() => createSignalPulseShader(isNight), [isNight]);

  useEffect(() => {
    return () => {
      mainTubeGeo.dispose();
      forkGeos.continue.dispose();
      forkGeos.clarify.dispose();
      forkGeos.escalate.dispose();
      pulseMat.dispose();
    };
  }, [mainTubeGeo, forkGeos, pulseMat]);

  const progressRef = useRef(0.24);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const store = useMachineStore.getState();

    // 1. Camera director interpolation
    stepSceneCamera(
      rigRef.current,
      camera,
      store.activeStation,
      pointer,
      enableParallax,
      delta
    );

    // 2. Signal pulse shader + traveling orb
    const targetProgress = stationToProgress(store.activeStation);
    progressRef.current = dampValue(
      progressRef.current,
      targetProgress,
      3.5,
      delta
    );
    const tubeMat = mainTubeRef.current?.material as
      | THREE.ShaderMaterial
      | undefined;
    if (tubeMat?.uniforms) {
      tubeMat.uniforms.uTime.value = state.clock.elapsedTime;
      tubeMat.uniforms.uProgress.value = progressRef.current;
    }

    if (signalOrbRef.current) {
      const point = routes.curve.getPointAt(
        Math.min(0.995, Math.max(0.005, progressRef.current))
      );
      signalOrbRef.current.position.copy(point);
    }

    // 3. Station 1: Railway gate lowers when origin active or railway unlocked
    if (gateArmRef.current) {
      const gateDown =
        store.activeStation === "origin" ||
        store.hoveredStation === "origin" ||
        store.railwayUnlocked;
      const targetAngle = gateDown ? 0.04 : -0.78;
      gateArmRef.current.rotation.z = dampValue(
        gateArmRef.current.rotation.z,
        targetAngle,
        6,
        delta
      );
    }

    // 4. Station 2: Intelligence Engine 3-way routing paddle
    if (forkPaddleRef.current) {
      const targetFork = FORK_ANGLES[store.activeForkChoice];
      forkPaddleRef.current.rotation.y = dampValue(
        forkPaddleRef.current.rotation.y,
        targetFork,
        8,
        delta
      );
    }

    // 5. Station 3: Exchange drum rotation
    if (exchangeDrumRef.current) {
      const speed =
        store.activeStation === "exchange" ||
        store.hoveredStation === "exchange"
          ? 0.9
          : 0.25;
      exchangeDrumRef.current.rotation.y += delta * speed;
    }

    // 6. Station 5: Workshop artifacts gentle float when active
    if (workshopGroupRef.current) {
      const lift =
        store.activeStation === "workshop" ||
        store.hoveredStation === "workshop"
          ? 0.12
          : 0;
      workshopGroupRef.current.position.y = dampValue(
        workshopGroupRef.current.position.y,
        0.34 + lift,
        5,
        delta
      );
    }

    // 7. Station 6: Signal halo spin
    if (signalRingRef.current) {
      signalRingRef.current.rotation.z += delta * 0.65;
    }
  });

  const handleStationClick = (stationId: StationId) => {
    const store = useMachineStore.getState();
    store.selectStation(stationId);
    audioEngine.playRelayClick(store.soundEnabled);
  };

  const handleStationHover = (stationId: StationId | null) => {
    useMachineStore.getState().setHoveredStation(stationId);
  };

  const activeStation = useMachineStore((s) => s.activeStation);
  const activeForkChoice = useMachineStore((s) => s.activeForkChoice);

  const plinthColor = isNight ? "#1b201c" : "#e5dfd0";
  const plateColor = isNight ? "#262d28" : "#d8d1c0";
  const aluminumColor = isNight ? "#9ba29b" : "#b8bcb4";
  const petrolColor = isNight ? "#2b8a7e" : "#14534b";
  const orangeColor = isNight ? "#ff6238" : "#f45124";
  const darkMetal = "#1a1d19";

  return (
    <group>
      <color attach="background" args={[isNight ? "#101311" : "#f3f0e8"]} />
      {/* Studio Workshop Lighting */}
      <ambientLight intensity={isNight ? 0.55 : 1.05} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isNight ? 1.1 : 1.9}
        color={isNight ? "#ffd9c4" : "#fff9f0"}
        castShadow={shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-5, 4, -4]}
        intensity={isNight ? 0.8 : 0.6}
        color={isNight ? "#4da89b" : "#dbe7e3"}
      />
      <pointLight
        position={[-0.3, 1.8, 0.2]}
        intensity={isNight ? 2.4 : 0.9}
        distance={5}
        color={orangeColor}
      />

      {/* Precision Tabletop Chassis */}
      <group>
        <mesh position={[0, 0, 0]} receiveShadow={shadows}>
          <boxGeometry args={[6.4, 0.24, 4.8]} />
          <meshStandardMaterial
            color={plinthColor}
            roughness={0.62}
            metalness={0.08}
          />
        </mesh>

        {/* Brushed Aluminum Bezel Frame */}
        <mesh position={[0, 0.13, 0]} receiveShadow={shadows}>
          <boxGeometry args={[6.1, 0.04, 4.5]} />
          <meshStandardMaterial
            color={aluminumColor}
            roughness={0.28}
            metalness={0.82}
          />
        </mesh>

        {/* Matte Rubber Feet */}
        {[
          [-2.85, -0.18, 2.05],
          [2.85, -0.18, 2.05],
          [-2.85, -0.18, -2.05],
          [2.85, -0.18, -2.05],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <cylinderGeometry args={[0.18, 0.2, 0.12, 16]} />
            <meshStandardMaterial color={darkMetal} roughness={0.9} />
          </mesh>
        ))}

        {/* Engraved Floor Deck */}
        <mesh position={[0, 0.16, 0]} receiveShadow={shadows}>
          <boxGeometry args={[5.8, 0.04, 4.2]} />
          <meshStandardMaterial
            color={plateColor}
            roughness={0.7}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Main Signal Conduit & Traveling Amber Orb */}
      <mesh ref={mainTubeRef} geometry={mainTubeGeo} material={pulseMat} />
      <mesh ref={signalOrbRef}>
        <sphereGeometry args={[0.09, 18, 18]} />
        <meshStandardMaterial
          color={orangeColor}
          emissive={orangeColor}
          emissiveIntensity={isNight ? 2.8 : 1.7}
          roughness={0.2}
        />
      </mesh>

      {/* Station 1: The Origin — Miniature Railway Crossing */}
      <group
        position={[-2.2, 0.19, 1.3]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("origin");
        }}
        onPointerOver={() => handleStationHover("origin")}
        onPointerOut={() => handleStationHover(null)}
      >
        <mesh position={[0, 0, 0]} receiveShadow={shadows}>
          <boxGeometry args={[1.45, 0.08, 1.2]} />
          <meshStandardMaterial
            color={activeStation === "origin" ? petrolColor : plateColor}
            roughness={0.5}
          />
        </mesh>
        {/* Steel Rails */}
        <mesh position={[0, 0.06, -0.16]}>
          <boxGeometry args={[1.25, 0.04, 0.05]} />
          <meshStandardMaterial color={aluminumColor} metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.06, 0.16]}>
          <boxGeometry args={[1.25, 0.04, 0.05]} />
          <meshStandardMaterial color={aluminumColor} metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Sleepers */}
        {[-0.45, -0.22, 0, 0.22, 0.45].map((x, idx) => (
          <mesh key={idx} position={[x, 0.045, 0]}>
            <boxGeometry args={[0.08, 0.02, 0.54]} />
            <meshStandardMaterial color={darkMetal} roughness={0.8} />
          </mesh>
        ))}
        {/* Crossing Post */}
        <mesh position={[-0.45, 0.28, -0.36]}>
          <cylinderGeometry args={[0.05, 0.06, 0.48, 12]} />
          <meshStandardMaterial color={aluminumColor} metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Articulated Gate Arm */}
        <group ref={gateArmRef} position={[-0.45, 0.42, -0.36]}>
          <mesh position={[0.45, 0, 0.18]}>
            <boxGeometry args={[0.92, 0.05, 0.05]} />
            <meshStandardMaterial
              color={orangeColor}
              emissive={orangeColor}
              emissiveIntensity={activeStation === "origin" ? 0.5 : 0.1}
            />
          </mesh>
        </group>
      </group>

      {/* Station 2: The Intelligence Engine — Smoked Glass Prism + 3-Way Switch */}
      <group
        position={[-0.3, 0.19, 0.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("intelligence");
        }}
        onPointerOver={() => handleStationHover("intelligence")}
        onPointerOut={() => handleStationHover(null)}
      >
        {/* Base Turntable */}
        <mesh position={[0, 0.04, 0]} castShadow={shadows}>
          <cylinderGeometry args={[0.72, 0.78, 0.08, 28]} />
          <meshStandardMaterial
            color={aluminumColor}
            metalness={0.82}
            roughness={0.25}
          />
        </mesh>
        {/* Smoked Glass Prism Housing */}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.56, 0.62, 0.56, 6]} />
          <meshPhysicalMaterial
            color={isNight ? "#243330" : "#cad6d2"}
            transparent
            opacity={0.42}
            roughness={0.12}
            metalness={0.1}
          />
        </mesh>
        {/* Articulated Routing Paddle */}
        <group ref={forkPaddleRef} position={[0, 0.3, 0]}>
          <mesh position={[0.18, 0, 0]} castShadow={shadows}>
            <boxGeometry args={[0.54, 0.08, 0.1]} />
            <meshStandardMaterial
              color={orangeColor}
              emissive={orangeColor}
              emissiveIntensity={isNight ? 1.2 : 0.65}
              roughness={0.25}
            />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.22, 16]} />
            <meshStandardMaterial color={darkMetal} metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Fork Branch Tubes from Intelligence Engine */}
      {(["continue", "clarify", "escalate"] as ForkChoice[]).map((choice) => (
        <mesh key={choice} geometry={forkGeos[choice]}>
          <meshStandardMaterial
            color={activeForkChoice === choice ? orangeColor : petrolColor}
            emissive={activeForkChoice === choice ? orangeColor : petrolColor}
            emissiveIntensity={activeForkChoice === choice ? 1.4 : 0.2}
            transparent
            opacity={activeForkChoice === choice ? 0.95 : 0.35}
          />
        </mesh>
      ))}

      {/* Station 3: The Exchange — Mechanical Drum */}
      <group
        position={[1.8, 0.19, 0.4]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("exchange");
        }}
        onPointerOver={() => handleStationHover("exchange")}
        onPointerOut={() => handleStationHover(null)}
      >
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[1.15, 0.08, 1.15]} />
          <meshStandardMaterial color={plateColor} roughness={0.55} />
        </mesh>
        <mesh ref={exchangeDrumRef} position={[0, 0.38, 0]} castShadow={shadows}>
          <cylinderGeometry args={[0.42, 0.42, 0.52, 20]} />
          <meshStandardMaterial
            color={activeStation === "exchange" ? orangeColor : "#c89d54"}
            metalness={0.78}
            roughness={0.26}
          />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <torusGeometry args={[0.34, 0.035, 10, 28]} />
          <meshStandardMaterial color={aluminumColor} metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Station 4: The Network — 18-Region Dispatch Matrix */}
      <group
        position={[1.7, 0.19, -1.4]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("network");
        }}
        onPointerOver={() => handleStationHover("network")}
        onPointerOut={() => handleStationHover(null)}
      >
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[1.4, 0.08, 1.15]} />
          <meshStandardMaterial color={plateColor} roughness={0.55} />
        </mesh>
        {[
          [-0.4, -0.3],
          [0, -0.3],
          [0.4, -0.3],
          [-0.4, 0.2],
          [0, 0.2],
          [0.4, 0.2],
        ].map(([x, z], idx) => (
          <mesh key={idx} position={[x, 0.22, z]} castShadow={shadows}>
            <cylinderGeometry args={[0.09, 0.11, 0.28, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? petrolColor : aluminumColor}
              emissive={activeStation === "network" ? petrolColor : "#000000"}
              emissiveIntensity={activeStation === "network" ? 0.6 : 0}
              metalness={0.65}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>

      {/* Station 5: The Workshop — Open Workbench Artifacts */}
      <group
        position={[-1.7, 0.19, -1.3]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("workshop");
        }}
        onPointerOver={() => handleStationHover("workshop")}
        onPointerOut={() => handleStationHover(null)}
      >
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[1.5, 0.1, 1.15]} />
          <meshStandardMaterial color={plateColor} roughness={0.65} />
        </mesh>
        <group ref={workshopGroupRef} position={[0, 0.34, 0]}>
          <mesh position={[-0.45, 0, -0.15]} castShadow={shadows}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color={orangeColor} roughness={0.3} />
          </mesh>
          <mesh position={[-0.15, 0.04, 0.18]} castShadow={shadows}>
            <octahedronGeometry args={[0.14]} />
            <meshStandardMaterial color={petrolColor} roughness={0.25} />
          </mesh>
          <mesh position={[0.18, 0.02, -0.12]} castShadow={shadows}>
            <cylinderGeometry args={[0.1, 0.1, 0.24, 16]} />
            <meshStandardMaterial color={aluminumColor} metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.45, 0, 0.18]} castShadow={shadows}>
            <torusGeometry args={[0.11, 0.035, 10, 20]} />
            <meshStandardMaterial color="#c89d54" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Station 6: The Signal — Illuminated Relay Beacon */}
      <group
        position={[0, 0.19, -1.9]}
        onClick={(e) => {
          e.stopPropagation();
          handleStationClick("signal");
        }}
        onPointerOver={() => handleStationHover("signal")}
        onPointerOut={() => handleStationHover(null)}
      >
        <mesh position={[0, 0.22, 0]} castShadow={shadows}>
          <cylinderGeometry args={[0.14, 0.24, 0.44, 18]} />
          <meshStandardMaterial color={darkMetal} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh ref={signalRingRef} position={[0, 0.62, 0]}>
          <torusGeometry args={[0.26, 0.03, 12, 32]} />
          <meshStandardMaterial
            color={orangeColor}
            emissive={orangeColor}
            emissiveIntensity={activeStation === "signal" ? 1.8 : 0.7}
          />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color={orangeColor}
            emissive={orangeColor}
            emissiveIntensity={isNight ? 2.4 : 1.3}
          />
        </mesh>
      </group>

      {/* Subtle Station Base Pedestal Rings */}
      {STATIONS.map((station) => {
        const active = activeStation === station.id;
        return (
          <mesh
            key={station.id}
            position={[
              station.anchorPosition[0],
              0.185,
              station.anchorPosition[2],
            ]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.58, 0.64, 32]} />
            <meshBasicMaterial
              color={active ? orangeColor : petrolColor}
              transparent
              opacity={active ? 0.85 : 0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}
