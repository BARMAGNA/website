"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Color, Group, MeshPhongMaterial } from "three";
import ThreeGlobe from "three-globe";

type Location = { lat: number; lng: number };
export type GlobeRoute = {
  from: Location;
  to: Location;
  altitude: number;
  color: string;
};

type WorldProps = {
  countries: object[];
  routes: GlobeRoute[];
  center: Location;
  visible: boolean;
  onReady: () => void;
  onLost: () => void;
};

// Adapted from Aceternity UI's GitHub Globe and Globe Demo.
function Globe({
  countries,
  routes,
  center,
  visible,
  onReady,
  onLost,
}: WorldProps) {
  const groupRef = useRef<Group>(null);
  const globeRef = useRef<ThreeGlobe>(null);
  const painted = useRef(false);
  const canvas = useThree(({ gl }) => gl.domElement);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const globe = new ThreeGlobe({ animateIn: false });
    const material = globe.globeMaterial() as MeshPhongMaterial;
    material.color = new Color("#1c3027");
    material.emissive = new Color("#0b1511");
    material.emissiveIntensity = 0.82;
    material.shininess = 12;

    const points = [
      ...routes.map(({ to, color }) => ({ ...to, color })),
      {
        ...center,
        color: "#ffcd86",
      },
    ];

    globe
      .globeCurvatureResolution(5)
      .showAtmosphere(true)
      .atmosphereColor("#b1d6bd")
      .atmosphereAltitude(0.095)
      .hexPolygonsData(countries)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.42)
      .hexPolygonColor(() => "#89b89d")
      .arcsData(routes)
      .arcStartLat((route) => (route as GlobeRoute).from.lat)
      .arcStartLng((route) => (route as GlobeRoute).from.lng)
      .arcEndLat((route) => (route as GlobeRoute).to.lat)
      .arcEndLng((route) => (route as GlobeRoute).to.lng)
      .arcAltitude((route) => (route as GlobeRoute).altitude)
      .arcColor("color")
      .arcStroke(0.18)
      .arcDashLength(0.63)
      .arcDashGap(0.13)
      .arcDashAnimateTime(3400)
      .pointsData(points)
      .pointColor("color")
      .pointRadius(0.85)
      .pointAltitude(0.016)
      .pointResolution(8)
      .pointsMerge(true)
      .ringsData([center])
      .ringColor(() => (time: number) => `rgba(241, 182, 106, ${1 - time})`)
      .ringMaxRadius(5)
      .ringPropagationSpeed(2)
      .ringRepeatPeriod(2600);

    group.add(globe);
    globeRef.current = globe;
    painted.current = false;
    return () => {
      globe._destructor();
      group.remove(globe);
      globeRef.current = null;
    };
  }, [countries, routes, center]);

  useEffect(() => {
    if (visible) globeRef.current?.resumeAnimation();
    else globeRef.current?.pauseAnimation();
  }, [visible]);

  useEffect(() => {
    const lose = (event: Event) => {
      event.preventDefault();
      painted.current = false;
      onLost();
    };
    canvas.addEventListener("webglcontextlost", lose);
    return () => canvas.removeEventListener("webglcontextlost", lose);
  }, [canvas, onLost]);

  useFrame(({ gl }) => {
    if (
      !painted.current &&
      globeRef.current &&
      !gl.getContext().isContextLost()
    ) {
      painted.current = true;
      onReady();
    }
  });

  return <group ref={groupRef} />;
}

function getCameraPosition(center: Location): [number, number, number] {
  const latitude = (center.lat * Math.PI) / 180;
  const longitude = (center.lng * Math.PI) / 180;
  const distance = 337;
  return [
    distance * Math.cos(latitude) * Math.sin(longitude),
    distance * Math.sin(latitude),
    distance * Math.cos(latitude) * Math.cos(longitude),
  ];
}

function GlobePixelBudget() {
  const width = useThree(({ size }) => size.width);
  const setDpr = useThree((state) => state.setDpr);

  useEffect(() => {
    setDpr(
      Math.min(window.devicePixelRatio || 1, 1.1, 1680 / Math.max(1, width)),
    );
  }, [setDpr, width]);

  return null;
}

export function World(props: WorldProps) {
  return (
    <Canvas
      camera={{
        position: getCameraPosition(props.center),
        fov: 41,
        near: 1,
        far: 1000,
      }}
      dpr={[0.8, 1.1]}
      frameloop={props.visible ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}
    >
      <GlobePixelBudget />
      <ambientLight intensity={0.56} color="#cfefde" />
      <directionalLight
        position={[-180, 250, 390]}
        color="#d7eedc"
        intensity={2}
      />
      <directionalLight
        position={[160, 140, -180]}
        color="#d6a369"
        intensity={1.2}
      />
      <Globe {...props} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={props.visible}
        autoRotateSpeed={0.48}
        minPolarAngle={0.55}
        maxPolarAngle={2.55}
      />
    </Canvas>
  );
}
