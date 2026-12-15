"use client";

import React, { Component, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { MachineAssembly } from "@/components/machine/MachineAssembly";
import { MachineFallback } from "@/components/machine/MachineFallback";
import { getTierConfig } from "@/engine/quality-manager";
import { useMachineStore } from "@/store/machine-store";
import type { QualityTier } from "@/types/portfolio";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function DecisionMachineCanvas({
  qualityTier,
}: {
  qualityTier: QualityTier;
}) {
  const [hidden, setHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const setMachineInteractiveReady = useMachineStore(
    (s) => s.setMachineInteractiveReady
  );

  useEffect(() => {
    const onVisibilityChange = () => {
      setHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (contextLost || qualityTier === "static") {
    return <MachineFallback reason={contextLost ? "context-lost" : "static"} />;
  }

  const tierCfg = getTierConfig(qualityTier);

  return (
    <CanvasErrorBoundary fallback={<MachineFallback reason="error" />}>
      <div className="relative h-full w-full">
        <Canvas
          dpr={tierCfg.dpr}
          shadows={tierCfg.shadows}
          frameloop={hidden ? "never" : "always"}
          camera={{ position: [-0.2, 2.8, 4.8], fov: 38, near: 0.1, far: 40 }}
          gl={{
            antialias: tierCfg.antialias,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            setMachineInteractiveReady(true);
            const dom = gl.domElement;
            dom.addEventListener(
              "webglcontextlost",
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <MachineAssembly
            enableParallax={tierCfg.enableParallax}
            signalSegments={tierCfg.signalSegments}
            shadows={tierCfg.shadows}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
