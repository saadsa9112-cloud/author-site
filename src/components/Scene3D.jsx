import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport interactive Three.js 3D atmosphere & centerpiece sculpted
 * gilded hardcover book. Responds smoothly to mouse parallax and page scroll.
 */
export default function Scene3D({ paused = false }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8f5ef, 0.036);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 9.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully skip 3D WebGL backdrop if GPU/WebGL is unavailable
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Soft sunlit editorial gallery lighting
    const ambient = new THREE.AmbientLight(0xfffaf2, 1.8);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4df, 2.3);
    keyLight.position.set(5.5, 6.2, 6.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4ba8a, 1.6);
    rimLight.position.set(-5.8, 2.0, -3.0);
    scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xd6bc8c, 2.6, 18, 1.5);
    warmPoint.position.set(2.4, 1.2, 4.2);
    scene.add(warmPoint);

    const coolAccent = new THREE.PointLight(0xeae2d5, 1.4, 16, 1.6);
    coolAccent.position.set(-4.2, -2.5, 2.0);
    scene.add(coolAccent);

    // Deep Espresso linen & Antique Gold foil cover matching the loader book!
    const createCoverTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 768;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 512, 768);
      grad.addColorStop(0, '#443730');
      grad.addColorStop(0.55, '#352a24');
      grad.addColorStop(1, '#29201b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 768);

      // Fine linen cloth weave grain
      for (let i = 0; i < 9000; i += 1) {
        const x = Math.random() * 512;
        const y = Math.random() * 768;
        ctx.fillStyle = `rgba(248, 245, 239, ${Math.random() * 0.032})`;
        ctx.fillRect(x, y, 1.5, 1.5);
      }

      // Double antique gold foil border
      ctx.strokeStyle = 'rgba(206, 182, 134, 0.85)';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, 440, 696);
      ctx.strokeStyle = 'rgba(206, 182, 134, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(50, 50, 412, 668);

      // Corner ornaments
      const corners = [
        [50, 50],
        [462, 50],
        [50, 718],
        [462, 718],
      ];
      ctx.fillStyle = 'rgba(206, 182, 134, 0.8)';
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Celestial astrolabe medallion
      const cx = 256;
      const cy = 360;
      const rings = [118, 96, 68, 34];
      rings.forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(219, 194, 145, ${idx === 0 ? 0.72 : 0.48})`;
        ctx.lineWidth = idx === 0 ? 2 : 1.1;
        ctx.stroke();
      });

      // Radiating compass lines
      ctx.save();
      ctx.translate(cx, cy);
      for (let i = 0; i < 12; i += 1) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, 34);
        ctx.lineTo(0, i % 3 === 0 ? 132 : 96);
        ctx.strokeStyle = 'rgba(219, 194, 145, 0.36)';
        ctx.lineWidth = i % 3 === 0 ? 1.4 : 0.8;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(8, -8);
      ctx.lineTo(28, 0);
      ctx.lineTo(8, 8);
      ctx.lineTo(0, 28);
      ctx.lineTo(-8, 8);
      ctx.lineTo(-28, 0);
      ctx.lineTo(-8, -8);
      ctx.closePath();
      ctx.fillStyle = '#e2cfa6';
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#f8f5ef';
      ctx.font = '500 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('K Y L E  W E S T', 256, 128);

      ctx.fillStyle = 'rgba(235, 217, 178, 0.78)';
      ctx.font = 'italic 18px Georgia, serif';
      ctx.fillText('Collector’s Archive', 256, 616);

      ctx.beginPath();
      ctx.moveTo(156, 636);
      ctx.lineTo(356, 636);
      ctx.strokeStyle = 'rgba(206, 182, 134, 0.55)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const coverTexture = createCoverTexture();

    // Sculpted 3D Hero Book Group
    const bookGroup = new THREE.Group();
    const coverMat = new THREE.MeshStandardMaterial({
      map: coverTexture,
      roughness: 0.58,
      metalness: 0.18,
    });
    const leatherMat = new THREE.MeshStandardMaterial({
      color: 0x382d27,
      roughness: 0.72,
      metalness: 0.12,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xb69a68,
      roughness: 0.34,
      metalness: 0.82,
    });
    const pagesMat = new THREE.MeshStandardMaterial({
      color: 0xf4ece0,
      roughness: 0.88,
      metalness: 0.04,
    });

    const bw = 2.45;
    const bh = 3.55;
    const bd = 0.54;

    // Inner pages block
    const pagesMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bw - 0.08, bh - 0.14, bd - 0.12),
      pagesMat
    );
    pagesMesh.position.x = 0.03;
    bookGroup.add(pagesMesh);

    // Front cover board
    const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.075), [
      leatherMat,
      leatherMat,
      leatherMat,
      leatherMat,
      coverMat,
      leatherMat,
    ]);
    frontBoard.position.z = bd / 2 - 0.03;
    bookGroup.add(frontBoard);

    // Back cover board
    const backBoard = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.075), leatherMat);
    backBoard.position.z = -bd / 2 + 0.03;
    bookGroup.add(backBoard);

    // Rounded spine
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.11, bh, bd), leatherMat);
    spine.position.x = -bw / 2 + 0.03;
    bookGroup.add(spine);

    // Gold raised spine bands
    [-1.1, -0.35, 0.35, 1.1].forEach((yPos) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.04, bd + 0.02), goldMat);
      band.position.set(-bw / 2 + 0.028, yPos, 0);
      bookGroup.add(band);
    });

    // Brass corner guards on front cover
    const cornerGeo = new THREE.BoxGeometry(0.18, 0.18, 0.09);
    [
      [bw / 2 - 0.07, bh / 2 - 0.07],
      [bw / 2 - 0.07, -bh / 2 + 0.07],
    ].forEach(([cx, cy]) => {
      const guard = new THREE.Mesh(cornerGeo, goldMat);
      guard.position.set(cx, cy, bd / 2 - 0.025);
      bookGroup.add(guard);
    });

    // Antique gold silk bookmark ribbon peeking below
    const bookmark = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.9, 0.015),
      new THREE.MeshStandardMaterial({ color: 0xb69a68, roughness: 0.65, metalness: 0.25 })
    );
    bookmark.position.set(0.18, -bh / 2 - 0.25, 0.06);
    bookmark.rotation.z = -0.06;
    bookGroup.add(bookmark);

    // Delicate antique gold orbital rings around the hero book
    const ringGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.014, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0xb69a68,
        roughness: 0.38,
        metalness: 0.78,
        transparent: true,
        opacity: 0.44,
      })
    );
    outerRing.rotation.x = Math.PI * 0.38;
    outerRing.rotation.y = Math.PI * 0.18;
    ringGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.01, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0xcbb286,
        roughness: 0.35,
        metalness: 0.75,
        transparent: true,
        opacity: 0.34,
      })
    );
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.25;
    ringGroup.add(innerRing);

    // Tiny orbital stars on ring
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), goldMat);
      bead.position.set(Math.cos(angle) * 2.85, Math.sin(angle) * 2.85, 0);
      outerRing.add(bead);
    }

    const centerpiece = new THREE.Group();
    centerpiece.add(bookGroup);
    centerpiece.add(ringGroup);
    scene.add(centerpiece);

    // Subtle warm gold & beige floating dust motes (light-mode normal blending)
    const particleCount = 340;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const goldColor = new THREE.Color(0xb69a68);
    const beigeColor = new THREE.Color(0x9e8c74);
    const espressoTint = new THREE.Color(0x81786f);

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = (Math.random() - 0.5) * 18;
      positions[i3 + 2] = (Math.random() - 0.5) * 16 - 2;
      speeds[i] = 0.06 + Math.random() * 0.16;

      const pick = Math.random();
      const c = pick < 0.6 ? goldColor : pick < 0.88 ? beigeColor : espressoTint;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Mouse & scroll targets
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let targetScroll = 0;

    const handleMouseMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(Math.max(window.scrollY / max, 0), 1);
    };

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      // Yield 100% of GPU & CPU while the 3D BookLoader overlay is playing
      if (pausedRef.current) return;
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      scrollProgress += (targetScroll - scrollProgress) * 0.055;

      const isNarrow = window.innerWidth < 1120;
      const baseX = isNarrow ? 2.15 : 2.55;
      const heroVisibility = Math.max(0, 1 - scrollProgress * 4.2);

      // On compact panes/mobile, keep the 3D hero book tucked gently away from hero copy
      centerpiece.visible = heroVisibility > 0.01 && window.innerWidth >= 900;
      centerpiece.position.x =
        baseX + pointer.x * 0.35 + scrollProgress * (isNarrow ? 2.6 : 3.4);
      centerpiece.position.y =
        Math.sin(t * 0.65) * 0.16 + pointer.y * 0.22 + scrollProgress * 1.1;
      centerpiece.position.z = -scrollProgress * 11.5;

      const baseScale = isNarrow ? 0.66 : 0.94;
      const scaleTarget = baseScale * (0.25 + heroVisibility * 0.75);
      centerpiece.scale.setScalar(Math.max(scaleTarget, 0.01));

      bookGroup.rotation.y =
        -0.48 + Math.sin(t * 0.42) * 0.22 + pointer.x * 0.36 + scrollProgress * 2.2;
      bookGroup.rotation.x = 0.1 + Math.cos(t * 0.38) * 0.06 - pointer.y * 0.18;
      bookGroup.rotation.z = -0.05 + Math.sin(t * 0.25) * 0.025;

      outerRing.rotation.z = t * 0.09 + scrollProgress * 1.2;
      innerRing.rotation.y = -t * 0.12 - scrollProgress * 1.4;

      warmPoint.intensity = 1.4 + heroVisibility * 3.2;
      outerRing.material.opacity = heroVisibility * 0.5;
      innerRing.material.opacity = heroVisibility * 0.35;

      // Drift particles gently
      const posAttr = particlesGeo.getAttribute('position');
      for (let i = 0; i < particleCount; i += 1) {
        const idx = i * 3 + 1;
        posAttr.array[idx] += speeds[i] * 0.008;
        if (posAttr.array[idx] > 9) posAttr.array[idx] = -9;
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = t * 0.014 + pointer.x * 0.05;
      particles.rotation.x = scrollProgress * 0.22;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      coverTexture.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div className="webgl-stage" ref={containerRef} aria-hidden="true" />
      <div className="webgl-vignette" aria-hidden="true" />
    </>
  );
}
