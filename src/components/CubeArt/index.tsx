type Point = [number, number, number];

const VERTICES: Point[] = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];
const FACES = [
  [0, 3, 2, 1],
  [4, 5, 6, 7],
  [0, 4, 7, 3],
  [1, 2, 6, 5],
  [3, 7, 6, 2],
  [0, 1, 5, 4],
];
const SHELL_SCALE = 1.25;
const CAMERA_DISTANCE = 9;
const DARK = [70, 16, 122];
const LIGHT = [158, 62, 240];

interface CubeProps {
  x: number;
  y: number;
  size: number;
  tiltX: number;
  tiltY: number;
  opacity?: number;
}

/** A still of one hero cube: shaded solid inside a larger wire shell. */
function Cube({ x: cx, y: cy, size, tiltX, tiltY, opacity = 1 }: CubeProps) {
  const rotate = ([x, y, z]: Point): Point => {
    const x1 = x * Math.cos(tiltY) + z * Math.sin(tiltY);
    const z1 = z * Math.cos(tiltY) - x * Math.sin(tiltY);
    return [
      x1,
      y * Math.cos(tiltX) - z1 * Math.sin(tiltX),
      z1 * Math.cos(tiltX) + y * Math.sin(tiltX),
    ];
  };
  const project = (scale: number) =>
    VERTICES.map((vertex) => {
      const [x, y, z] = rotate(vertex);
      const k =
        (size * scale * CAMERA_DISTANCE) / (CAMERA_DISTANCE - z * scale);
      return [cx + x * k, cy - y * k];
    });
  const outline = (points: number[][], face: number[]) =>
    `M${face.map((i) => points[i].map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;

  const core = project(1);
  const shell = project(SHELL_SCALE);
  const faces = FACES.map((face) => {
    const normal = rotate(
      [0, 1, 2].map(
        (axis) => face.reduce((sum, i) => sum + VERTICES[i][axis], 0) / 4,
      ) as Point,
    );
    const [a, b, c] = face.map((i) => core[i]);
    const light = Math.max(
      0,
      Math.min(1, 0.5 + normal[1] * 0.45 - normal[0] * 0.25),
    );
    return {
      core: outline(core, face),
      shell: outline(shell, face),
      inFront: normal[2] > 0.05,
      visible:
        (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0,
      fill: `rgb(${DARK.map((dark, i) => Math.round(dark + (LIGHT[i] - dark) * light)).join(",")})`,
    };
  });
  const wires = (inFront: boolean) =>
    faces
      .filter((face) => face.inFront === inFront)
      .map((face) => (
        <path
          key={face.shell}
          d={face.shell}
          fill="none"
          stroke="#9a3df0"
          strokeWidth={1.2}
          strokeOpacity={inFront ? 0.85 : 0.4}
        />
      ));

  return (
    <g opacity={opacity}>
      {wires(false)}
      {faces
        .filter((face) => face.visible)
        .map((face) => (
          <path key={face.core} d={face.core} fill={face.fill} />
        ))}
      {wires(true)}
    </g>
  );
}

/** Stands in for the screenshot on projects that don't have one. */
export default function CubeArt({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <g className="card-media origin-center">
        <Cube x={250} y={200} size={58} tiltX={0.5} tiltY={0.7} />
        <Cube x={420} y={130} size={38} tiltX={0.4} tiltY={0.4} opacity={0.7} />
        <Cube x={400} y={270} size={24} tiltX={0.6} tiltY={1} opacity={0.5} />
      </g>
    </svg>
  );
}
