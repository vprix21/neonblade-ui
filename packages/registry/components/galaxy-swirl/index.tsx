"use client";

import { useCallback, useEffect, useRef } from "react";
import * as THREE from "three";

export interface GalaxySwirlProps {
  /** Core / bulge color at the galactic center (hex, rgb or hsl). */
  coreColor?: string;
  /** Spiral arm color toward the galaxy's outer edge. */
  armColor?: string;
  /** Secondary color sprinkled through the arms for nebula-like variety. */
  accentColor?: string;
  /** Scene background color. */
  bgColor?: string;
  /** Total number of galaxy particles (clamped 500–12000). */
  particleCount?: number;
  /** Number of spiral arms (clamped 2–8). */
  armCount?: number;
  /** How many turns the spiral winds through from core to edge. */
  spiralTwist?: number;
  /** Outer radius of the galaxy disk in world units. */
  galaxyRadius?: number;
  /** Radius of the bright central bulge in world units. */
  coreRadius?: number;
  /** Fuzziness / scatter of particles around the idealized arm curve. */
  armSpread?: number;
  /** Vertical thickness of the disk — 0 = perfectly flat. */
  diskDepth?: number;
  /** Camera elevation angle in degrees (0 = edge-on, 90 = top-down). */
  tilt?: number;
  /** Camera distance from the galaxy center in world units. */
  cameraDistance?: number;
  /**
   * Overall rotation speed multiplier. The whole galaxy spins as one rigid
   * body, so the spiral arms keep their shape and never wind up over time.
   */
  rotationSpeed?: number;
  /** Twinkle individual stars' brightness over time. */
  twinkle?: boolean;
  /** Twinkle animation speed. */
  twinkleSpeed?: number;
  /** Render a sparse background starfield for depth. */
  fieldStars?: boolean;
  /** Number of background field stars (clamped 0–3000). */
  fieldStarCount?: number;
  /** Show the glowing core sprite at the galactic center. */
  showCore?: boolean;
  /** Slowly orbit the camera around the galaxy for a cinematic feel. */
  autoRotate?: boolean;
  /** Auto-rotate speed. */
  autoRotateSpeed?: number;
  /** Subtle pointer-driven camera parallax. */
  parallax?: boolean;
  /** Parallax strength in world units. */
  parallaxStrength?: number;
  /** Overall opacity 0–100. */
  opacity?: number;
  /**
   * Glow intensity for every particle — brightens their color and grows the
   * soft halo sprite size so bright hues read as luminous instead of flat.
   * 0 dims them to tight pinpricks; higher values bloom and wash out.
   */
  glow?: number;
  className?: string;
}

const MAX_PARTICLES = 12000;
const MAX_FIELD_STARS = 3000;
const CORE_FRACTION = 0.18;
const ACCENT_PROBABILITY = 0.14;
// The whole disk spins as one rigid body (every particle shares the same
// angular speed) so the spiral arms keep their shape indefinitely instead of
// winding tighter over time, which a radius-dependent speed would cause.
const RIGID_ANGULAR_SPEED = 0.14; // rad/s at rotationSpeed = 1 (~45s/revolution)

export function GalaxySwirl({
  coreColor = "#fff3cf",
  armColor = "#7dd3ff",
  accentColor = "#d59bff",
  bgColor = "#010106",
  particleCount = 6000,
  armCount = 4,
  spiralTwist = 2.6,
  galaxyRadius = 14,
  coreRadius = 2.5,
  armSpread = 0.4,
  diskDepth = 0.6,
  tilt = 35,
  cameraDistance = 22,
  rotationSpeed = 1,
  twinkle = true,
  twinkleSpeed = 1,
  fieldStars = true,
  fieldStarCount = 900,
  showCore = true,
  autoRotate = true,
  autoRotateSpeed = 0.05,
  parallax = true,
  parallaxStrength = 1,
  opacity = 100,
  glow = 1.4,
  className,
}: GalaxySwirlProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  // Values read every frame in the render loop — changing these never
  // rebuilds the particle set.
  const liveRef = useRef({
    coreColor,
    armColor,
    accentColor,
    bgColor,
    diskDepth,
    tilt,
    cameraDistance,
    rotationSpeed,
    twinkle,
    twinkleSpeed,
    showCore,
    autoRotate,
    autoRotateSpeed,
    parallax,
    parallaxStrength,
    opacity,
    glow,
  });

  useEffect(() => {
    liveRef.current = {
      coreColor,
      armColor,
      accentColor,
      bgColor,
      diskDepth,
      tilt,
      cameraDistance,
      rotationSpeed,
      twinkle,
      twinkleSpeed,
      showCore,
      autoRotate,
      autoRotateSpeed,
      parallax,
      parallaxStrength,
      opacity,
      glow,
    };
  }, [
    coreColor,
    armColor,
    accentColor,
    bgColor,
    diskDepth,
    tilt,
    cameraDistance,
    rotationSpeed,
    twinkle,
    twinkleSpeed,
    showCore,
    autoRotate,
    autoRotateSpeed,
    parallax,
    parallaxStrength,
    opacity,
    glow,
  ]);

  // Normalised cursor position (-1…1); used only for camera parallax.
  const cursorRef = useRef({ x: 0, y: 0 });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }, []);

  const onMouseLeave = useCallback(() => {
    cursorRef.current = { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    const W = mount.clientWidth || 800;
    const H = mount.clientHeight || 600;
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.pointerEvents = "none";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    renderer.setClearColor(liveRef.current.bgColor, 1);

    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 500);
    camera.position.set(0, 10, 22);
    camera.lookAt(0, 0, 0);

    // ── Glow sprite texture (shared by stars, core and field) ────────────
    const texCanvas = document.createElement("canvas");
    texCanvas.width = texCanvas.height = 64;
    const tCtx = texCanvas.getContext("2d")!;
    const grd = tCtx.createRadialGradient(32, 32, 0, 32, 32, 28);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.3, "rgba(255,255,255,0.65)");
    grd.addColorStop(0.65, "rgba(255,255,255,0.15)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    tCtx.fillStyle = grd;
    tCtx.fillRect(0, 0, 64, 64);
    const starTex = new THREE.CanvasTexture(texCanvas);

    // ── Galaxy particle data ───────────────────────────────────────────────
    const N = Math.max(500, Math.min(Math.round(particleCount), MAX_PARTICLES));
    const ARMS = Math.max(2, Math.min(Math.round(armCount), 8));
    const R_OUT = Math.max(4, Math.min(galaxyRadius, 40));
    const R_CORE = Math.max(0.5, Math.min(coreRadius, R_OUT * 0.6));
    const SPREAD = Math.max(0, Math.min(armSpread, 2));
    const TWIST = spiralTwist;

    const radii = new Float32Array(N);
    const angles = new Float32Array(N);
    const yUnit = new Float32Array(N);
    const colorT = new Float32Array(N);
    const isCoreP = new Uint8Array(N);
    const isAccentP = new Uint8Array(N);
    const phase = new Float32Array(N);
    const brightnessBase = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const coreParticle = Math.random() < CORE_FRACTION;
      let r: number;
      let a: number;
      if (coreParticle) {
        r = Math.pow(Math.random(), 0.5) * R_CORE * 1.3;
        a = Math.random() * Math.PI * 2;
      } else {
        r = R_CORE + Math.pow(Math.random(), 0.7) * (R_OUT - R_CORE);
        const arm = Math.floor(Math.random() * ARMS);
        const armOffset = (arm / ARMS) * Math.PI * 2;
        const spiralAngle = (r / R_OUT) * TWIST * Math.PI * 2;
        const scatter = (Math.random() - 0.5) * SPREAD;
        a = armOffset + spiralAngle + scatter;
      }
      radii[i] = r;
      angles[i] = a;
      const t = Math.max(0, Math.min(1, r / R_OUT));
      colorT[i] = t;
      isCoreP[i] = coreParticle ? 1 : 0;
      isAccentP[i] =
        !coreParticle && t > 0.25 && Math.random() < ACCENT_PROBABILITY ? 1 : 0;
      const thickness = coreParticle ? 2.2 : Math.max(0.15, 1 - t * 0.85);
      yUnit[i] = (Math.random() * 2 - 1) * thickness;
      phase[i] = Math.random() * Math.PI * 2;
      brightnessBase[i] = 0.55 + Math.random() * 0.65;
    }

    const curPos = new Float32Array(N * 3);
    const colArr = new Float32Array(N * 3);

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(curPos, 3);
    const colAttr = new THREE.BufferAttribute(colArr, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("color", colAttr);

    const BASE_STAR_SIZE = 0.15;
    const mat = new THREE.PointsMaterial({
      vertexColors: true,
      size: BASE_STAR_SIZE,
      sizeAttenuation: true,
      map: starTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(geo, mat));

    // ── Core glow sprite ───────────────────────────────────────────────────
    const coreGeo = new THREE.BufferGeometry();
    coreGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array([0, 0, 0]), 3),
    );
    const BASE_CORE_SIZE = Math.max(1.5, R_CORE * 1.1);
    const coreMat = new THREE.PointsMaterial({
      color: new THREE.Color(liveRef.current.coreColor),
      size: BASE_CORE_SIZE,
      sizeAttenuation: true,
      map: starTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const corePoints = new THREE.Points(coreGeo, coreMat);
    scene.add(corePoints);

    // ── Background field stars ────────────────────────────────────────────
    const NF = fieldStars
      ? Math.max(0, Math.min(Math.round(fieldStarCount), MAX_FIELD_STARS))
      : 0;
    const fieldPos = new Float32Array(NF * 3);
    const fieldCol = new Float32Array(NF * 3);
    for (let i = 0; i < NF; i++) {
      const r = R_OUT * 1.5 + Math.random() * R_OUT * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      fieldPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      fieldPos[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      fieldPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const b = 0.5 + Math.random() * 0.5;
      fieldCol[i * 3] = b;
      fieldCol[i * 3 + 1] = b;
      fieldCol[i * 3 + 2] = Math.min(1, b + 0.15);
    }
    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(fieldPos, 3));
    fieldGeo.setAttribute("color", new THREE.BufferAttribute(fieldCol, 3));
    const BASE_FIELD_SIZE = 0.1;
    const fieldMat = new THREE.PointsMaterial({
      vertexColors: true,
      size: BASE_FIELD_SIZE,
      sizeAttenuation: true,
      map: starTex,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fieldPoints = new THREE.Points(fieldGeo, fieldMat);
    scene.add(fieldPoints);

    const workCore = new THREE.Color();
    const workArm = new THREE.Color();
    const workAccent = new THREE.Color();

    // ── Animation ─────────────────────────────────────────────────────────
    let animId = 0;
    let elapsed = 0;
    let camPX = 0;
    let camPY = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      const live = liveRef.current;

      workCore.set(live.coreColor);
      workArm.set(live.armColor);
      workAccent.set(live.accentColor);
      renderer.setClearColor(live.bgColor, 1);

      mat.opacity = live.opacity / 100;
      coreMat.color.copy(workCore);
      coreMat.visible = live.showCore;
      const glowAmt = Math.max(0, live.glow);
      const glowBrightness = 0.3 + 0.7 * glowAmt;
      mat.size = BASE_STAR_SIZE * (0.6 + 0.4 * glowAmt);
      coreMat.size = BASE_CORE_SIZE * (0.7 + 0.3 * glowAmt);
      fieldMat.size = BASE_FIELD_SIZE * (0.8 + 0.2 * glowAmt);
      coreMat.opacity =
        (live.opacity / 100) *
        (0.6 + 0.4 * glowAmt) *
        (0.7 + 0.3 * Math.sin(elapsed * 2.2));
      fieldMat.opacity = (live.opacity / 100) * 0.6;
      fieldPoints.visible = fieldStars && NF > 0;
      fieldPoints.rotation.y += dt * 0.002 * live.rotationSpeed;

      const twinkleOn = live.twinkle;
      const depth = live.diskDepth;

      for (let i = 0; i < N; i++) {
        const r = radii[i];
        angles[i] += live.rotationSpeed * RIGID_ANGULAR_SPEED * dt;
        const a = angles[i];

        const x = r * Math.cos(a);
        const z = r * Math.sin(a);
        const y = yUnit[i] * depth * 0.5;

        curPos[i * 3] = x;
        curPos[i * 3 + 1] = y;
        curPos[i * 3 + 2] = z;

        const t = colorT[i];
        const target = isAccentP[i] ? workAccent : workArm;
        const cr = workCore.r + (target.r - workCore.r) * t;
        const cg = workCore.g + (target.g - workCore.g) * t;
        const cb = workCore.b + (target.b - workCore.b) * t;

        const twinkleMul = twinkleOn
          ? 1 + 0.35 * Math.sin(elapsed * live.twinkleSpeed * 1.7 + phase[i])
          : 1;
        const radial = isCoreP[i] ? 1.4 : 1.1 - 0.6 * t;
        const brightness = Math.max(
          0,
          radial * brightnessBase[i] * twinkleMul * glowBrightness,
        );

        colArr[i * 3] = cr * brightness;
        colArr[i * 3 + 1] = cg * brightness;
        colArr[i * 3 + 2] = cb * brightness;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // ── Camera: tilted orbit + pointer parallax ──────────────────────────
      const tiltRad = (Math.max(0, Math.min(90, live.tilt)) * Math.PI) / 180;
      const dist = Math.max(4, live.cameraDistance);
      const az = live.autoRotate ? elapsed * live.autoRotateSpeed : 0;
      const baseX = Math.sin(az) * Math.cos(tiltRad) * dist;
      const baseZ = Math.cos(az) * Math.cos(tiltRad) * dist;
      const baseY = Math.sin(tiltRad) * dist;

      const targetPX = live.parallax ? cursorRef.current.x * live.parallaxStrength : 0;
      const targetPY = live.parallax ? -cursorRef.current.y * live.parallaxStrength : 0;
      camPX += (targetPX - camPX) * 0.06;
      camPY += (targetPY - camPY) * 0.06;

      camera.position.set(baseX + camPX, baseY + camPY, baseZ);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    tick();

    // ── Resize ─────────────────────────────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(mount);
    window.addEventListener("resize", onResize);

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      geo.dispose();
      mat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      fieldGeo.dispose();
      fieldMat.dispose();
      starTex.dispose();
      renderer.dispose();
    };
  }, [
    particleCount,
    armCount,
    galaxyRadius,
    coreRadius,
    armSpread,
    spiralTwist,
    fieldStars,
    fieldStarCount,
  ]);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 z-0 overflow-hidden${className ? ` ${className}` : ""}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    />
  );
}

export default GalaxySwirl;
