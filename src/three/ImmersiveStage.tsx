import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWorldStations } from './stations';

gsap.registerPlugin(ScrollTrigger);

interface HoveredHud {
  x: number;
  y: number;
  code: string;
  label: string;
  detail: string;
}

export function ImmersiveStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredHud, setHoveredHud] = useState<HoveredHud | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0d10);
    scene.fog = new THREE.FogExp2(0x0b0d10, 0.028);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      180
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Metallic PBR Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Scene Lighting
    const hemiLight = new THREE.HemisphereLight(0xcfd9e6, 0x0b0d10, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xedf1f5, 1.45);
    keyLight.position.set(-8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe59a3c, 0.85);
    rimLight.position.set(10, 6, -30);
    scene.add(rimLight);

    const stations = buildWorldStations();
    scene.add(stations.root);

    // Scroll progress driven by GSAP ScrollTrigger
    const scrollState = { progress: 0 };
    const scrollTween = gsap.to(scrollState, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: prefersReducedMotion ? false : 1.0
      }
    });

    // Pointer tracking + Raycaster for Igloo blocks
    const pointer = new THREE.Vector2(-99, -99);
    const smoothPointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let activeHoverIndex = -1;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    const camPos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const worldProj = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const t = Math.min(1, Math.max(0, scrollState.progress));

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.06;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.06;

      stations.cameraCurve.getPointAt(t, camPos);
      stations.lookCurve.getPointAt(t, lookTarget);

      // Mobile viewport framing adjustment
      const isNarrow = window.innerWidth < 900;
      if (isNarrow) {
        camPos.x *= 0.25;
        lookTarget.x *= 0.25;
      }

      if (!prefersReducedMotion) {
        camPos.x += smoothPointer.x * 0.42;
        camPos.y += smoothPointer.y * 0.26;
      }

      camera.position.copy(camPos);
      camera.lookAt(lookTarget);

      // Station micro-motions
      if (!prefersReducedMotion) {
        stations.walletGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.24 + 0.18;
        stations.scannerBeam.position.y = Math.sin(elapsed * 2.1) * 0.85;
        stations.devicesGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.12;
        stations.cadRingGroup.rotation.y = elapsed * 0.24;
        stations.iglooLight.intensity = 13 + Math.sin(elapsed * 2.0) * 1.5;
      }

      // Exploded hardware disassembly tied to scroll end (0.62 -> 0.92)
      const explodeFactor = Math.min(1, Math.max(0, (t - 0.58) / 0.28));
      stations.explodableLayers.forEach((layer) => {
        const targetY = layer.assembledY + layer.explodedOffset * explodeFactor;
        layer.mesh.position.y += (targetY - layer.mesh.position.y) * 0.12;
      });

      // Raycasting on Station 0 Igloo blocks when near top of journey
      if (t < 0.25 && !isNarrow) {
        raycaster.setFromCamera(pointer, camera);
        const meshes = stations.hudNodes.map((n) => n.mesh);
        const hits = raycaster.intersectObjects(meshes, false);
        const hitMesh = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
        const foundIdx = hitMesh ? stations.hudNodes.findIndex((n) => n.mesh === hitMesh) : -1;

        if (foundIdx !== activeHoverIndex) {
          activeHoverIndex = foundIdx;
          if (foundIdx >= 0) {
            const node = stations.hudNodes[foundIdx];
            node.mesh.getWorldPosition(worldProj);
            worldProj.project(camera);
            setHoveredHud({
              x: (worldProj.x * 0.5 + 0.5) * window.innerWidth,
              y: (-worldProj.y * 0.5 + 0.5) * window.innerHeight,
              code: node.code,
              label: node.label,
              detail: node.detail
            });
          } else {
            setHoveredHud(null);
          }
        } else if (foundIdx >= 0) {
          const node = stations.hudNodes[foundIdx];
          node.mesh.getWorldPosition(worldProj);
          worldProj.project(camera);
          setHoveredHud({
            x: (worldProj.x * 0.5 + 0.5) * window.innerWidth,
            y: (-worldProj.y * 0.5 + 0.5) * window.innerHeight,
            code: node.code,
            label: node.label,
            detail: node.detail
          });
        }
      } else if (activeHoverIndex !== -1) {
        activeHoverIndex = -1;
        setHoveredHud(null);
      }

      // Smooth block displacement & emissive highlight on hover
      stations.hudNodes.forEach((node, idx) => {
        const isHit = idx === activeHoverIndex;
        const offsetAmt = isHit ? 0.42 : 0;
        const tx = node.basePos.x + node.normal.x * offsetAmt;
        const ty = node.basePos.y + node.normal.y * offsetAmt;
        const tz = node.basePos.z + node.normal.z * offsetAmt;
        node.mesh.position.x += (tx - node.mesh.position.x) * 0.14;
        node.mesh.position.y += (ty - node.mesh.position.y) * 0.14;
        node.mesh.position.z += (tz - node.mesh.position.z) * 0.14;

        const mat = node.mesh.material as THREE.MeshStandardMaterial;
        const targetEmissive = isHit ? 0.55 : 0.0;
        mat.emissive.setHex(0xe59a3c);
        mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.14;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
      stations.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div className="webgl-stage" ref={containerRef} aria-hidden="true" />
      {hoveredHud && (
        <div className="hud-overlay" aria-hidden="true">
          <svg className="hud-svg">
            <line
              x1={hoveredHud.x}
              y1={hoveredHud.y}
              x2={hoveredHud.x + 36}
              y2={hoveredHud.y - 22}
              stroke="#E59A3C"
              strokeWidth="1.5"
            />
            <circle cx={hoveredHud.x} cy={hoveredHud.y} r="4" fill="#F2B661" />
          </svg>
          <div
            className="hud-callout"
            style={{ left: `${hoveredHud.x + 36}px`, top: `${hoveredHud.y - 22}px` }}
          >
            <div className="hud-callout-title">{hoveredHud.code}</div>
            <div>{hoveredHud.label}</div>
            <div>{hoveredHud.detail}</div>
          </div>
        </div>
      )}
    </>
  );
}
