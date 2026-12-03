import * as THREE from 'three';

export interface HudTargetNode {
  mesh: THREE.Mesh;
  code: string;
  label: string;
  detail: string;
  basePos: THREE.Vector3;
  normal: THREE.Vector3;
}

export interface ExplodableLayer {
  mesh: THREE.Object3D;
  assembledY: number;
  explodedOffset: number;
}

export interface WorldStations {
  root: THREE.Group;
  hudNodes: HudTargetNode[];
  iglooLight: THREE.PointLight;
  walletGroup: THREE.Group;
  scannerBeam: THREE.Mesh;
  devicesGroup: THREE.Group;
  cadRingGroup: THREE.Group;
  hardwareGroup: THREE.Group;
  explodableLayers: ExplodableLayer[];
  cameraCurve: THREE.CatmullRomCurve3;
  lookCurve: THREE.CatmullRomCurve3;
  dispose: () => void;
}

export function buildWorldStations(): WorldStations {
  const root = new THREE.Group();
  const hudNodes: HudTargetNode[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared PBR Mineral / Industrial Materials
  const slateMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a202b,
      roughness: 0.72,
      metalness: 0.22,
      flatShading: true
    })
  );

  const darkBlockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x242c3a,
      roughness: 0.56,
      metalness: 0.35
    })
  );

  const brushedMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8a97a8,
      roughness: 0.28,
      metalness: 0.85
    })
  );

  const tungstenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe59a3c,
      emissive: 0xd98022,
      emissiveIntensity: 1.4,
      roughness: 0.3,
      metalness: 0.2
    })
  );

  const pcbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x14332a,
      roughness: 0.45,
      metalness: 0.3
    })
  );

  // ============================================================
  // ARCTIC / MINERAL TERRAIN CORRIDOR
  // ============================================================
  const terrainGeo = trackGeo(new THREE.PlaneGeometry(110, 160, 56, 80));
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const corridorClear = Math.min(1, Math.max(0, (Math.abs(x) - 3.2) / 9.0));
    const ridge =
      (Math.sin(x * 0.22 + z * 0.14) * 1.45 +
        Math.cos(x * 0.41 - z * 0.28) * 0.85 +
        Math.sin(z * 0.08) * 0.7) *
      corridorClear;
    posAttr.setY(i, -2.55 + ridge);
  }
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(terrainGeo, slateMat);
  terrain.position.set(0, 0, -45);
  root.add(terrain);

  // Subtle floor track guide rails along the 5 stations
  const railGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.04, 108));
  const leftRail = new THREE.Mesh(railGeo, brushedMetalMat);
  leftRail.position.set(-2.6, -2.48, -44);
  const rightRail = new THREE.Mesh(railGeo, brushedMetalMat);
  rightRail.position.set(2.6, -2.48, -44);
  root.add(leftRail, rightRail);

  // ============================================================
  // STATION 0 (z = 0): MODULAR IGLOO / IT COMMAND MONOLITH
  // ============================================================
  const iglooGroup = new THREE.Group();
  iglooGroup.position.set(2.2, -1.65, 0);
  root.add(iglooGroup);

  const coreSphere = new THREE.Mesh(
    trackGeo(new THREE.IcosahedronGeometry(1.15, 1)),
    tungstenMat
  );
  coreSphere.position.y = 1.1;
  iglooGroup.add(coreSphere);

  const iglooLight = new THREE.PointLight(0xf2b661, 14, 16, 1.5);
  iglooLight.position.set(2.2, -0.4, 0);
  root.add(iglooLight);

  const blockGeo = trackGeo(new THREE.BoxGeometry(0.92, 0.46, 0.56));
  const rings = [
    { count: 10, radius: 2.15, y: 0.3 },
    { count: 9, radius: 1.92, y: 0.84 },
    { count: 7, radius: 1.52, y: 1.38 },
    { count: 5, radius: 0.98, y: 1.9 }
  ];

  const hudLabels = [
    { code: 'NODE_01 // ONSITE', label: 'Soporte en planta', detail: 'Ontígola / Ocaña · Presencial' },
    { code: 'NODE_02 // RF_PDA', label: 'Terminales Almacén', detail: 'PDA · Escáner · Zebra' },
    { code: 'NODE_03 // NET_LAN', label: 'Redes & Wi-Fi', detail: 'APs · Cableado · Rack' },
    { code: 'NODE_04 // TICKET', label: 'Gestión ServiceNow', detail: 'SLA · Proveedores · Stock' }
  ];

  let blockIdx = 0;
  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.28;
      // Leave an architectural portal gap on the front-left angle
      if (rIdx <= 1 && Math.abs(Math.sin(angle - 0.5)) < 0.25 && Math.cos(angle - 0.5) > 0.7) {
        continue;
      }

      const mat = darkBlockMat.clone();
      materials.push(mat);
      const mesh = new THREE.Mesh(blockGeo, mat);

      const bx = Math.cos(angle) * ring.radius;
      const bz = Math.sin(angle) * ring.radius;
      const basePos = new THREE.Vector3(bx, ring.y, bz);
      mesh.position.copy(basePos);
      mesh.lookAt(0, ring.y - 0.25, 0);
      iglooGroup.add(mesh);

      const normal = new THREE.Vector3(bx, 0.18, bz).normalize();
      const meta = hudLabels[blockIdx % hudLabels.length];
      hudNodes.push({
        mesh,
        code: meta.code,
        label: meta.label,
        detail: meta.detail,
        basePos: basePos.clone(),
        normal
      });
      blockIdx++;
    }
  });

  // ============================================================
  // STATION 1 (z = -22): WALLET LOYALTY CARD + LASER SCANNER
  // ============================================================
  const walletGroup = new THREE.Group();
  walletGroup.position.set(-2.2, 0.2, -22);
  root.add(walletGroup);

  const cardBody = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.2, 2.0, 0.14)),
    darkBlockMat
  );
  walletGroup.add(cardBody);

  const cardTrim = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.26, 2.06, 0.06)),
    brushedMetalMat
  );
  walletGroup.add(cardTrim);

  const cardChip = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.46, 0.34, 0.17)),
    tungstenMat
  );
  cardChip.position.set(-0.95, 0.15, 0);
  walletGroup.add(cardChip);

  // QR Matrix blocks on card front
  const qrGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.17));
  for (let qx = 0; qx < 5; qx++) {
    for (let qy = 0; qy < 5; qy++) {
      if ((qx + qy) % 2 === 0 || (qx === 2 && qy === 2)) {
        const bit = new THREE.Mesh(qrGeo, brushedMetalMat);
        bit.position.set(0.42 + qx * 0.16, -0.4 + qy * 0.16, 0);
        walletGroup.add(bit);
      }
    }
  }

  const scannerBeam = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.55, 0.045, 0.28)),
    tungstenMat
  );
  scannerBeam.position.set(0, 0.6, 0);
  walletGroup.add(scannerBeam);

  // ============================================================
  // STATION 2 (z = -44): MOBILE TERMINALS / PDAs (CALC 3D & NUTRI)
  // ============================================================
  const devicesGroup = new THREE.Group();
  devicesGroup.position.set(2.3, 0.1, -44);
  root.add(devicesGroup);

  const phoneBodyGeo = trackGeo(new THREE.BoxGeometry(1.35, 2.65, 0.16));
  const screenGeo = trackGeo(new THREE.PlaneGeometry(1.16, 2.38));

  const deviceA = new THREE.Group();
  deviceA.position.set(-0.95, 0.15, 0.3);
  deviceA.rotation.y = -0.25;
  deviceA.add(new THREE.Mesh(phoneBodyGeo, brushedMetalMat));
  const screenA = new THREE.Mesh(
    screenGeo,
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x161f2b,
        emissive: 0x3b4d63,
        emissiveIntensity: 0.45,
        roughness: 0.2
      })
    )
  );
  screenA.position.z = 0.085;
  deviceA.add(screenA);

  const deviceB = new THREE.Group();
  deviceB.position.set(0.95, -0.15, -0.3);
  deviceB.rotation.y = 0.22;
  deviceB.add(new THREE.Mesh(phoneBodyGeo, darkBlockMat));
  const screenB = new THREE.Mesh(
    screenGeo,
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1c2822,
        emissive: 0x52b788,
        emissiveIntensity: 0.35,
        roughness: 0.25
      })
    )
  );
  screenB.position.z = 0.085;
  deviceB.add(screenB);

  // Floating telemetry bars representing Calc3D cost blocks
  for (let b = 0; b < 4; b++) {
    const bar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.85, 0.18, 0.08)),
      b === 0 ? tungstenMat : brushedMetalMat
    );
    bar.position.set(-0.95, -0.45 + b * 0.35, 0.55);
    bar.rotation.y = -0.25;
    devicesGroup.add(bar);
  }

  devicesGroup.add(deviceA, deviceB);

  // ============================================================
  // STATION 3 (z = -66): PARAMETRIC 3D CAD PLATFORM (COOKIECAD)
  // ============================================================
  const cadRingGroup = new THREE.Group();
  cadRingGroup.position.set(-2.1, -0.25, -66);
  root.add(cadRingGroup);

  const buildPlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.4, 0.16, 3.4)),
    darkBlockMat
  );
  buildPlate.position.y = -0.7;
  cadRingGroup.add(buildPlate);

  const contourOuter = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.15, 0.11, 10, 24)),
    brushedMetalMat
  );
  contourOuter.rotation.x = Math.PI / 2;
  contourOuter.position.y = -0.2;
  cadRingGroup.add(contourOuter);

  const contourInner = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.72, 0.08, 10, 18)),
    tungstenMat
  );
  contourInner.rotation.x = Math.PI / 2;
  contourInner.position.y = 0.35;
  cadRingGroup.add(contourInner);

  const cadExtrusion = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.55, 0.65, 0.95, 8, 1, true)),
    brushedMetalMat
  );
  cadExtrusion.position.y = 0.15;
  cadRingGroup.add(cadExtrusion);

  // ============================================================
  // STATION 4 (z = -88): EXPLODED HARDWARE & NFC COIL ASSEMBLY
  // ============================================================
  const hardwareGroup = new THREE.Group();
  hardwareGroup.position.set(2.1, 0.0, -88);
  hardwareGroup.rotation.set(0.28, -0.45, 0.08);
  root.add(hardwareGroup);

  const chassisLayer = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.1, 0.14, 3.6)),
    darkBlockMat
  );

  const batteryLayer = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.5, 0.16, 2.2)),
    brushedMetalMat
  );

  const pcbGroup = new THREE.Group();
  const pcbBoard = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.85, 0.09, 3.15)),
    pcbMat
  );
  pcbGroup.add(pcbBoard);

  const socChip = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.55, 0.14, 0.55)),
    darkBlockMat
  );
  socChip.position.set(0.1, 0.08, -0.35);
  pcbGroup.add(socChip);

  const goldPads = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.1, 0.12, 0.25)),
    tungstenMat
  );
  goldPads.position.set(-0.2, 0.06, 0.9);
  pcbGroup.add(goldPads);

  const nfcCoil = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.65, 0.045, 8, 32)),
    tungstenMat
  );
  nfcCoil.rotation.x = Math.PI / 2;

  const glassLayer = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.05, 0.08, 3.55)),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b4d63,
        roughness: 0.12,
        metalness: 0.65,
        transparent: true,
        opacity: 0.72
      })
    )
  );

  hardwareGroup.add(chassisLayer, batteryLayer, pcbGroup, nfcCoil, glassLayer);

  const explodableLayers: ExplodableLayer[] = [
    { mesh: chassisLayer, assembledY: -0.32, explodedOffset: -1.1 },
    { mesh: batteryLayer, assembledY: -0.14, explodedOffset: -0.45 },
    { mesh: pcbGroup, assembledY: 0.04, explodedOffset: 0.25 },
    { mesh: nfcCoil, assembledY: 0.2, explodedOffset: 0.95 },
    { mesh: glassLayer, assembledY: 0.34, explodedOffset: 1.55 }
  ];

  // ============================================================
  // CAMERA FLIGHT PATH & LOOK-AT CURVES
  // ============================================================
  const cameraCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.8, 1.35, 6.8),
    new THREE.Vector3(1.8, 1.1, -15.2),
    new THREE.Vector3(-1.9, 1.25, -37.2),
    new THREE.Vector3(1.9, 1.35, -59.0),
    new THREE.Vector3(-1.7, 1.35, -81.0),
    new THREE.Vector3(-1.2, 1.6, -93.0)
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.7, -0.35, 0),
    new THREE.Vector3(-1.8, 0.1, -22),
    new THREE.Vector3(1.8, 0.05, -44),
    new THREE.Vector3(-1.7, -0.1, -66),
    new THREE.Vector3(1.8, 0.15, -88),
    new THREE.Vector3(1.2, 0.1, -92)
  ]);

  return {
    root,
    hudNodes,
    iglooLight,
    walletGroup,
    scannerBeam,
    devicesGroup,
    cadRingGroup,
    hardwareGroup,
    explodableLayers,
    cameraCurve,
    lookCurve,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    }
  };
}
