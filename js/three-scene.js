(() => {
  const mount = document.getElementById("three-stage");
  if (!mount || !window.THREE) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = window.matchMedia("(max-width: 760px)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 180);
  camera.position.set(0, 0, 56);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    mount.style.display = "none";
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.45));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const world = new THREE.Group();
  scene.add(world);

  // Ambient particle field spread across the full viewport.
  const particleCount = isSmallScreen ? 230 : 560;
  const positions = new Float32Array(particleCount * 3);
  const basePositions = new Float32Array(particleCount * 3);
  const phases = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i += 1) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 100;
    positions[i3 + 1] = (Math.random() - 0.5) * 90;
    positions[i3 + 2] = (Math.random() - 0.5) * 45;
    basePositions[i3] = positions[i3];
    basePositions[i3 + 1] = positions[i3 + 1];
    basePositions[i3 + 2] = positions[i3 + 2];
    phases[i] = Math.random() * Math.PI * 2;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0x73caff,
    size: isSmallScreen ? 0.15 : 0.19,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  world.add(particles);

  // A pair of softly illuminated DNA-like helices, with connecting rungs.
  function makeHelix(centerX, centerY, scale, opacity) {
    const group = new THREE.Group();
    const samples = 300;
    const turns = 5.4;
    const radius = 2.25 * scale;
    const height = 72 * scale;
    const strandA = [];
    const strandB = [];

    for (let i = 0; i <= samples; i += 1) {
      const t = i / samples;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;
      strandA.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
      strandB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius));
    }

    const curveA = new THREE.CatmullRomCurve3(strandA);
    const curveB = new THREE.CatmullRomCurve3(strandB);
    const tubeA = new THREE.TubeGeometry(curveA, samples, 0.045 * scale, 5, false);
    const tubeB = new THREE.TubeGeometry(curveB, samples, 0.045 * scale, 5, false);
    const matA = new THREE.MeshBasicMaterial({ color: 0x65caff, transparent: true, opacity: opacity, depthWrite: false });
    const matB = new THREE.MeshBasicMaterial({ color: 0x65e7bc, transparent: true, opacity: opacity * 0.88, depthWrite: false });
    group.add(new THREE.Mesh(tubeA, matA));
    group.add(new THREE.Mesh(tubeB, matB));

    const rungPositions = [];
    for (let i = 0; i <= samples; i += 12) {
      rungPositions.push(strandA[i].x, strandA[i].y, strandA[i].z);
      rungPositions.push(strandB[i].x, strandB[i].y, strandB[i].z);
    }
    const rungGeometry = new THREE.BufferGeometry();
    rungGeometry.setAttribute("position", new THREE.Float32BufferAttribute(rungPositions, 3));
    const rungMaterial = new THREE.LineBasicMaterial({ color: 0x8de3db, transparent: true, opacity: opacity * 0.56, depthWrite: false });
    group.add(new THREE.LineSegments(rungGeometry, rungMaterial));

    // Tiny luminous points at selected points on both strands.
    const beadPositions = [];
    for (let i = 0; i <= samples; i += 9) {
      beadPositions.push(strandA[i].x, strandA[i].y, strandA[i].z);
      beadPositions.push(strandB[i].x, strandB[i].y, strandB[i].z);
    }
    const beadGeometry = new THREE.BufferGeometry();
    beadGeometry.setAttribute("position", new THREE.Float32BufferAttribute(beadPositions, 3));
    const beadMaterial = new THREE.PointsMaterial({ color: 0xa1f3e3, size: 0.16 * scale, transparent: true, opacity: opacity * 1.2, depthWrite: false });
    group.add(new THREE.Points(beadGeometry, beadMaterial));

    group.position.set(centerX, centerY, -7);
    return group;
  }

  const leftHelix = makeHelix(-24, 1, isSmallScreen ? 0.72 : 1, isSmallScreen ? 0.16 : 0.26);
  const rightHelix = makeHelix(25, -5, isSmallScreen ? 0.62 : 0.84, isSmallScreen ? 0.11 : 0.16);
  world.add(leftHelix, rightHelix);

  // Fine connection web: points and lines form a quiet digital network.
  const networkPositions = [];
  const networkCount = isSmallScreen ? 35 : 76;
  for (let i = 0; i < networkCount; i += 1) {
    const ax = (Math.random() - 0.5) * 88;
    const ay = (Math.random() - 0.5) * 64;
    const az = (Math.random() - 0.5) * 24 - 10;
    const bx = ax + (Math.random() - 0.5) * 13;
    const by = ay + (Math.random() - 0.5) * 13;
    const bz = az + (Math.random() - 0.5) * 7;
    networkPositions.push(ax, ay, az, bx, by, bz);
  }
  const networkGeometry = new THREE.BufferGeometry();
  networkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(networkPositions, 3));
  const network = new THREE.LineSegments(
    networkGeometry,
    new THREE.LineBasicMaterial({ color: 0x5dbecb, transparent: true, opacity: 0.12, depthWrite: false })
  );
  world.add(network);

  // A few larger light points add depth without making the page noisy.
  const glowPositions = new Float32Array([
    -28, 18, -8, 0, -17, -12, 31, 23, -14, 20, -29, -8,
    -7, 34, -18, 38, -22, -13, -40, -8, -15
  ]);
  const glowGeometry = new THREE.BufferGeometry();
  glowGeometry.setAttribute("position", new THREE.BufferAttribute(glowPositions, 3));
  const glowPoints = new THREE.Points(glowGeometry, new THREE.PointsMaterial({
    color: 0x70ebcf, size: 0.55, transparent: true, opacity: 0.5, depthWrite: false
  }));
  world.add(glowPoints);


  // Soft blue light volumes drift through the entire viewport for a visible,
  // continuous ambient glow (separate from the finer particle field).
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const glowContext = glowCanvas.getContext("2d");
  const glowGradient = glowContext.createRadialGradient(128, 128, 3, 128, 128, 126);
  glowGradient.addColorStop(0, "rgba(95, 190, 255, 0.58)");
  glowGradient.addColorStop(0.22, "rgba(67, 160, 255, 0.28)");
  glowGradient.addColorStop(0.52, "rgba(46, 135, 255, 0.09)");
  glowGradient.addColorStop(1, "rgba(35, 120, 255, 0)");
  glowContext.fillStyle = glowGradient;
  glowContext.fillRect(0, 0, 256, 256);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const glowAnchors = [
    { x: -28, y: 18, z: -19, size: 34, phase: 0.2 },
    { x: 21, y: 24, z: -22, size: 39, phase: 1.8 },
    { x: 4, y: -24, z: -17, size: 31, phase: 3.1 },
    { x: -38, y: -16, z: -24, size: 27, phase: 4.6 },
    { x: 39, y: -8, z: -20, size: 33, phase: 5.4 }
  ];
  const driftingGlows = glowAnchors.map((anchor, index) => {
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      color: index % 2 === 0 ? 0x5bb8ff : 0x83dcff,
      transparent: true,
      opacity: isSmallScreen ? 0.13 : 0.21,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    glow.position.set(anchor.x, anchor.y, anchor.z);
    glow.scale.set(anchor.size, anchor.size, 1);
    world.add(glow);
    return { sprite: glow, ...anchor };
  });

  // Thin luminous lanes add slow-moving light trails across the scene.
  const lightLanes = [
    { x: -4, y: 22, z: -15, angle: -0.20, length: 84, phase: 0.1 },
    { x: 8, y: -9, z: -16, angle: 0.14, length: 78, phase: 2.2 },
    { x: -12, y: -29, z: -18, angle: -0.08, length: 72, phase: 4.1 }
  ].map((lane, index) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(lane.length, 0.12),
      new THREE.MeshBasicMaterial({
        color: index === 1 ? 0x76e4db : 0x58b6ff,
        transparent: true,
        opacity: isSmallScreen ? 0.075 : 0.13,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    mesh.position.set(lane.x, lane.y, lane.z);
    mesh.rotation.z = lane.angle;
    world.add(mesh);
    return { mesh, ...lane };
  });

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  window.addEventListener("pointermove", (event) => {
    pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  let frameId = 0;
  let lastFrame = 0;
  function render(time = 0) {
    frameId = 0;
    const elapsed = time * 0.00018;
    pointer.x += (pointer.targetX - pointer.x) * 0.025;
    pointer.y += (pointer.targetY - pointer.y) * 0.025;

    if (!reducedMotion) {
      world.rotation.y = pointer.x * 0.025 + Math.sin(elapsed) * 0.025;
      world.rotation.x = pointer.y * 0.018;
      leftHelix.rotation.y = Math.sin(elapsed * 1.2) * 0.12;
      rightHelix.rotation.y = -Math.sin(elapsed * 0.9) * 0.15;
      particles.rotation.y = elapsed * 0.16;

      driftingGlows.forEach((glow, index) => {
        const drift = elapsed * (0.32 + index * 0.035) + glow.phase;
        glow.sprite.position.x = glow.x + Math.sin(drift) * 11;
        glow.sprite.position.y = glow.y + Math.cos(drift * 0.82) * 8;
        glow.sprite.material.opacity = (isSmallScreen ? 0.10 : 0.17) + (Math.sin(drift * 1.25) + 1) * 0.035;
      });

      lightLanes.forEach((lane, index) => {
        const drift = elapsed * (0.28 + index * 0.05) + lane.phase;
        lane.mesh.position.x = lane.x + Math.sin(drift) * 18;
        lane.mesh.position.y = lane.y + Math.cos(drift * 0.7) * 7;
        lane.mesh.material.opacity = (isSmallScreen ? 0.045 : 0.09) + (Math.sin(drift) + 1) * 0.022;
      });

      const current = particleGeometry.attributes.position.array;
      for (let i = 0; i < particleCount; i += 1) {
        const i3 = i * 3;
        current[i3] = basePositions[i3] + Math.sin(elapsed * 2 + phases[i]) * 0.32;
        current[i3 + 1] = basePositions[i3 + 1] + Math.cos(elapsed * 2.4 + phases[i]) * 0.4;
      }
      particleGeometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
    if (!reducedMotion) frameId = requestAnimationFrame(render);
  }

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.45));
    if (reducedMotion) render(0);
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    } else if (!reducedMotion && !frameId) {
      frameId = requestAnimationFrame(render);
    }
  });

  if (reducedMotion) render(0);
  else frameId = requestAnimationFrame(render);
})();
