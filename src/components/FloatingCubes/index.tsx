"use client";

import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
// import { EffectComposer } from "./three"
import * as THREE from "three";
import Cube from "./cube";

interface Cube {
  position: THREE.Vector3;
  scale: number;
  component: ReactElement;
}

interface FloatingCubesConfig {
  speed: number;
  rotation: number;
  color: string;
  amount: number;
  range: number;
  xRange?: number;
  yRange?: number;
  zRange?: [number, number];
  minScale: number;
  maxScale: number;
}

const DefaultConfig: FloatingCubesConfig = {
  amount: 50,
  range: 25,
  minScale: 1,
  maxScale: 2,
  speed: 1,
  rotation: 1,
  color: "#550bc5",
};

// Helper function to validate an available position for a new cube
function isValidPosition(position: THREE.Vector3, cubes: Cube[]): boolean {
  return cubes.every((cube) => {
    const distance = cube.position.distanceTo(position);
    return distance > cube.scale;
  });
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function FloatingCubes(props: {
  config?: Partial<FloatingCubesConfig>;
  camera?: number[];
  controls?: boolean;
  background?: string;
}) {
  const config = { ...DefaultConfig, ...props.config };
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  // Nothing renders while the cubes are scrolled out of view.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new IntersectionObserver((entries) =>
      setOnScreen(entries[entries.length - 1].isIntersecting),
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const cubes = useMemo(() => {
    const generatedCubes: Cube[] = [];
    const xRange = config.xRange ?? config.range;
    const yRange = config.yRange ?? config.range;
    const zRange = config.zRange ?? [-config.range, config.range];

    for (let i = 0; i < config.amount; i++) {
      const scale =
        Math.random() * (config.maxScale - config.minScale) + config.minScale;
      const position = new THREE.Vector3(
        randomBetween(-xRange, xRange),
        randomBetween(-yRange, yRange),
        randomBetween(zRange[0], zRange[1])
      );

      if (isValidPosition(position, generatedCubes)) {
        generatedCubes.push({
          position: position,
          scale: scale,
          component: (
            <Cube
              key={i}
              config={{
                position: position,
                scale: scale,
                reverse: generatedCubes.length % 2 == 0 ? true : false,
                rotation:
                  Math.random() * (0.0025 - -0.0025) +
                  -0.0025 * config.rotation,
                range: config.range,
                color: config.color,
                speed: config.speed,
              }}
            />
          ),
        });
      }
    }

    return generatedCubes;
  }, [
    config.amount,
    config.color,
    config.maxScale,
    config.minScale,
    config.range,
    config.rotation,
    config.speed,
    config.xRange,
    config.yRange,
    config.zRange,
  ]);

  return (
    <Canvas
      ref={canvasRef}
      color={props.background || "transparent"}
      frameloop={onScreen ? "always" : "never"}
    >
      {/* Lit from the upper left so each face of a cube gets its own shade. */}
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 8, 7]} intensity={2.6} />

      {cubes.map((cube) => {
        return cube.component;
      })}

      {props.controls ? (
        <OrbitControls
          makeDefault
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
        />
      ) : (
        <PerspectiveCamera
          makeDefault
          position={
            props.camera
              ? new THREE.Vector3(
                  props.camera[0],
                  props.camera[1],
                  props.camera[2]
                )
              : [0, 0, 10]
          }
        />
      )}

      {/* <EffectComposer>
				<Bloom
					intensity={15.0}
					luminanceThreshold={0.03}
					luminanceSmoothing={0.20}
				/>
			</EffectComposer> */}
    </Canvas>
  );
}
