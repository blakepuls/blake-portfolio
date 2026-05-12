"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Cube, { type CubeHandle } from "../cube";

export default function Generator({ className }: { className?: string }) {
  const cubeRef = useRef<CubeHandle>(null);

  const saveScreenshot = () => {
    const dataUrl = cubeRef.current?.takeScreenshot();
    if (!dataUrl) return;

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "cube.png";
    link.click();
  };

  return (
    <div className={className}>
      <Canvas color="#FFF" className={`w-20 h-20 bg-red-500`}>
        <ambientLight />
        <Cube
          ref={cubeRef}
          config={{
            scale: 1,
            color: "#550bc5",
            rotation: 0.01,
            reverse: false,
            position: [0, 0, 3],
            range: 1,
            speed: 0,
          }}
        />
      </Canvas>
      <button className="" onClick={saveScreenshot}>
        Save
      </button>
    </div>
  );
}
