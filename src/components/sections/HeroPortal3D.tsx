import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { HeroPortalControls } from '../../motion/heroPortalControls';

interface HeroPortal3DProps {
  controls: HeroPortalControls;
  onFailure: () => void;
  onReady: () => void;
}

type Point = readonly [number, number];

const OUTER_PROFILE: readonly Point[] = [
  [-1.48, 2.18],
  [-1.68, 1.2],
  [-1.78, -0.45],
  [-1.25, -2.1],
  [0.42, -2.46],
  [1.44, -1.62],
  [1.64, 0.82],
  [1.05, 2.18],
];

const INNER_PROFILE: readonly Point[] = [
  [-0.72, 1.32],
  [-0.98, 0.68],
  [-1.02, -0.28],
  [-0.62, -1.35],
  [0.28, -1.52],
  [0.88, -0.96],
  [0.98, 0.5],
  [0.58, 1.3],
];

const FACET_COLORS = [
  new THREE.Color(0x968cae),
  new THREE.Color(0x625a78),
  new THREE.Color(0xb0a8c0),
  new THREE.Color(0x554e68),
  new THREE.Color(0x796f90),
  new THREE.Color(0xc6bed3),
  new THREE.Color(0x6e657f),
  new THREE.Color(0xa097b5),
];

const scaleProfile = (profile: readonly Point[], scale: number): Point[] =>
  profile.map(([x, y]) => [x * scale, y * scale]);

const createRingGeometry = (
  outer: readonly Point[],
  inner: readonly Point[],
  depth: number,
) => {
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const frontZ = depth * 0.5;
  const backZ = -frontZ;

  const addQuad = (
    a: readonly [number, number, number],
    b: readonly [number, number, number],
    c: readonly [number, number, number],
    d: readonly [number, number, number],
    color: THREE.Color,
  ) => {
    const offset = positions.length / 3;
    [a, b, c, d].forEach(([x, y, z]) => {
      positions.push(x, y, z);
      colors.push(color.r, color.g, color.b);
    });
    indices.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3);
  };

  outer.forEach((outerPoint, index) => {
    const nextIndex = (index + 1) % outer.length;
    const outerNext = outer[nextIndex];
    const innerPoint = inner[index];
    const innerNext = inner[nextIndex];
    const facetColor = FACET_COLORS[index % FACET_COLORS.length];
    const sideColor = facetColor.clone().lerp(new THREE.Color(0xdcd7ff), 0.12).multiplyScalar(0.72);

    addQuad(
      [outerPoint[0], outerPoint[1], frontZ],
      [outerNext[0], outerNext[1], frontZ],
      [innerNext[0], innerNext[1], frontZ],
      [innerPoint[0], innerPoint[1], frontZ],
      facetColor,
    );
    addQuad(
      [outerPoint[0], outerPoint[1], backZ],
      [innerPoint[0], innerPoint[1], backZ],
      [innerNext[0], innerNext[1], backZ],
      [outerNext[0], outerNext[1], backZ],
      sideColor,
    );
    addQuad(
      [outerPoint[0], outerPoint[1], backZ],
      [outerNext[0], outerNext[1], backZ],
      [outerNext[0], outerNext[1], frontZ],
      [outerPoint[0], outerPoint[1], frontZ],
      sideColor,
    );
    addQuad(
      [innerPoint[0], innerPoint[1], frontZ],
      [innerNext[0], innerNext[1], frontZ],
      [innerNext[0], innerNext[1], backZ],
      [innerPoint[0], innerPoint[1], backZ],
      sideColor.clone().multiplyScalar(0.88),
    );
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
};

const createProfileGeometry = (profile: readonly Point[]) => {
  const shape = new THREE.Shape();
  shape.moveTo(profile[0][0], profile[0][1]);
  profile.slice(1).forEach(([x, y]) => shape.lineTo(x, y));
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 1);
};

const disposeMaterial = (material: THREE.Material | THREE.Material[]) => {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }
  material.dispose();
};

const HeroPortal3D = ({ controls, onFailure, onReady }: HeroPortal3DProps) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !window.matchMedia('(max-width: 47.99rem)').matches,
        powerPreference: 'high-performance',
      });
    } catch {
      onFailure();
      return;
    }

    const compactViewport = window.matchMedia('(max-width: 47.99rem)').matches;
    const interactivePointer = window.matchMedia(
      '(min-width: 48rem) and (hover: hover) and (pointer: fine)',
    ).matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    const portal = new THREE.Group();
    const pointerTarget = new THREE.Vector2();
    const pointerCurrent = new THREE.Vector2();
    const canvas = renderer.domElement;
    let animationFrame = 0;
    let isDisposed = false;
    let isInViewport = false;
    let isContextLost = false;
    let hasRendered = false;

    canvas.className = 'hero-portal-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('role', 'presentation');
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    mount.appendChild(canvas);

    let environmentTarget: THREE.WebGLRenderTarget | null = null;
    if (!compactViewport) {
      const environment = new RoomEnvironment();
      environment.traverse((object) => {
        if (object instanceof THREE.PointLight) {
          object.color.set(0xdcd7ff);
          object.intensity *= 0.18;
        }

        if (object instanceof THREE.Mesh) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if (material instanceof THREE.MeshLambertMaterial) {
              material.emissive.set(0xdcd7ff);
              material.emissiveIntensity *= 0.18;
            } else if (material instanceof THREE.MeshStandardMaterial) {
              material.color.set(0x211e2d);
              material.roughness = 0.68;
            }
          });
        }
      });
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      environmentTarget = pmremGenerator.fromScene(environment, 0.06);
      scene.environment = environmentTarget.texture;
      environment.dispose();
      pmremGenerator.dispose();
    }

    const apertureProfile = scaleProfile(INNER_PROFILE, 1.16);
    const primaryGeometry = createRingGeometry(OUTER_PROFILE, apertureProfile, 0.5);
    const primaryMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc7bed8,
      vertexColors: true,
      metalness: 0.015,
      roughness: compactViewport ? 0.2 : 0.08,
      transmission: compactViewport ? 0 : 0.68,
      thickness: 0.42,
      ior: 1.45,
      attenuationColor: new THREE.Color(0xc5bddb),
      attenuationDistance: 2,
      specularIntensity: 0.92,
      specularColor: new THREE.Color(0xf1f0f5),
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      sheen: 0.18,
      sheenColor: new THREE.Color(0xdcd7ff),
      sheenRoughness: 0.32,
      envMapIntensity: compactViewport ? 0.45 : 0.85,
      transparent: true,
      opacity: compactViewport ? 0.76 : 0.68,
      side: THREE.DoubleSide,
    });
    const primaryRing = new THREE.Mesh(primaryGeometry, primaryMaterial);
    portal.add(primaryRing);

    const outerBevelGeometry = createRingGeometry(
      OUTER_PROFILE,
      scaleProfile(OUTER_PROFILE, 0.975),
      0.07,
    );
    const bevelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe7e2f2,
      metalness: 0,
      roughness: 0.08,
      transmission: compactViewport ? 0 : 0.72,
      thickness: 0.08,
      ior: 1.42,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      envMapIntensity: compactViewport ? 0.5 : 0.95,
      transparent: true,
      opacity: compactViewport ? 0.24 : 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const outerBevel = new THREE.Mesh(outerBevelGeometry, bevelMaterial);
    outerBevel.position.z = 0.28;
    portal.add(outerBevel);

    const innerBevelGeometry = createRingGeometry(
      scaleProfile(apertureProfile, 1.025),
      scaleProfile(apertureProfile, 0.985),
      0.065,
    );
    const innerBevel = new THREE.Mesh(innerBevelGeometry, bevelMaterial.clone());
    innerBevel.position.z = 0.275;
    portal.add(innerBevel);

    const rearGeometry = createRingGeometry(
      scaleProfile(OUTER_PROFILE, 1.035),
      scaleProfile(apertureProfile, 1.025),
      0.12,
    );
    const rearMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb8afd1,
      metalness: 0,
      roughness: 0.24,
      transmission: compactViewport ? 0 : 0.28,
      thickness: 0.18,
      clearcoat: 0.72,
      envMapIntensity: compactViewport ? 0.4 : 0.85,
      transparent: true,
      opacity: compactViewport ? 0.08 : 0.11,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rearShell = new THREE.Mesh(rearGeometry, rearMaterial);
    rearShell.position.set(-0.1, 0.05, -0.36);
    rearShell.rotation.z = -0.025;
    portal.add(rearShell);

    const voidProfile = scaleProfile(apertureProfile, 0.895);
    const voidGeometry = createProfileGeometry(voidProfile);
    const voidMaterial = new THREE.MeshBasicMaterial({
      color: 0x171522,
      transparent: true,
      opacity: compactViewport ? 0.12 : 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const voidPlane = new THREE.Mesh(voidGeometry, voidMaterial);
    voidPlane.position.z = -0.4;
    portal.add(voidPlane);

    const edgeGeometry = new THREE.EdgesGeometry(primaryGeometry, 24);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xe1dcf0,
      transparent: true,
      opacity: compactViewport ? 0.08 : 0.14,
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    edges.position.z = 0.012;
    portal.add(edges);

    const horizonGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.74, -0.08, -0.385),
      new THREE.Vector3(0.7, -0.08, -0.385),
    ]);
    const horizonMaterial = new THREE.LineBasicMaterial({
      color: 0xdcd7ff,
      transparent: true,
      opacity: 0.2,
    });
    portal.add(new THREE.Line(horizonGeometry, horizonMaterial));

    portal.rotation.set(-0.07, -0.14, -0.095);
    portal.position.y = -0.02;
    scene.add(portal);

    scene.add(new THREE.AmbientLight(0x332e43, compactViewport ? 1.8 : 1.35));
    scene.add(new THREE.HemisphereLight(0xe8e3f1, 0x111019, compactViewport ? 1.4 : 1.05));

    const keyLight = new THREE.PointLight(0xe2ddf4, compactViewport ? 32 : 22, 13, 2);
    keyLight.position.set(-3.4, 4.2, 5.2);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x8c7fb4, compactViewport ? 19 : 14, 11, 2);
    violetLight.position.set(3.6, -1.4, 3.8);
    scene.add(violetLight);

    const rimLight = new THREE.DirectionalLight(0xf1f0f5, compactViewport ? 1.05 : 0.8);
    rimLight.position.set(0.8, 2.5, 5);
    scene.add(rimLight);

    const canAnimate = () =>
      !isDisposed && !isContextLost && isInViewport && document.visibilityState === 'visible';

    const render = () => {
      renderer.render(scene, camera);
      if (!hasRendered) {
        hasRendered = true;
        onReady();
      }
    };

    const animate = (time: number) => {
      animationFrame = 0;
      if (!canAnimate()) return;

      const ambientWeight = 1 - controls.scrollProgress * 0.78;
      const pointerWeight = 1 - controls.scrollProgress * 0.88;
      pointerCurrent.lerp(pointerTarget, 0.045);
      portal.rotation.x =
        -0.07 +
        controls.rotation.x +
        Math.sin(time * 0.00014) * 0.014 * ambientWeight -
        pointerCurrent.y * 0.045 * pointerWeight;
      portal.rotation.y =
        -0.14 +
        controls.rotation.y +
        Math.cos(time * 0.00012) * 0.024 * ambientWeight +
        pointerCurrent.x * 0.06 * pointerWeight;
      portal.rotation.z =
        -0.095 + controls.rotation.z + Math.sin(time * 0.00009) * 0.007 * ambientWeight;
      portal.position.set(
        controls.position.x,
        -0.02 + controls.position.y + Math.sin(time * 0.00016) * 0.018 * ambientWeight,
        controls.position.z,
      );
      portal.scale.setScalar(controls.scale);
      canvas.style.opacity = THREE.MathUtils.clamp(controls.opacity, 0, 1).toFixed(3);
      render();
      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!animationFrame && canAnimate()) animationFrame = window.requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height || isContextLost) return;

      camera.aspect = width / height;
      const halfHeight = 2.46;
      const halfWidth = 1.78;
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const frameScale = compactViewport ? 0.9 : 1.1;
      const verticalDistance = halfHeight / (Math.tan(verticalFov * 0.5) * frameScale);
      const horizontalDistance = halfWidth / (Math.tan(verticalFov * 0.5) * camera.aspect * frameScale);
      camera.position.set(0, 0, Math.max(verticalDistance, horizontalDistance));
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compactViewport ? 1 : 1.5));
      renderer.setSize(width, height, false);
      startAnimation();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      pointerTarget.set(
        THREE.MathUtils.clamp(((event.clientX - bounds.left) / bounds.width - 0.5) * 2, -1, 1),
        THREE.MathUtils.clamp(((event.clientY - bounds.top) / bounds.height - 0.5) * 2, -1, 1),
      );
    };

    const resetPointer = () => pointerTarget.set(0, 0);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') startAnimation();
      else stopAnimation();
    };
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      stopAnimation();
      onFailure();
    };
    const handleContextRestored = () => {
      isContextLost = false;
      hasRendered = false;
      resize();
      startAnimation();
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting;
        if (isInViewport) startAnimation();
        else stopAnimation();
      },
      { threshold: 0 },
    );

    resizeObserver.observe(mount);
    intersectionObserver.observe(mount);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);
    if (interactivePointer) {
      mount.addEventListener('pointermove', handlePointerMove, { passive: true });
      mount.addEventListener('pointerleave', resetPointer);
    }

    resize();
    startAnimation();

    return () => {
      isDisposed = true;
      stopAnimation();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      if (interactivePointer) {
        mount.removeEventListener('pointermove', handlePointerMove);
        mount.removeEventListener('pointerleave', resetPointer);
      }

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          disposeMaterial(object.material);
        }
      });
      environmentTarget?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
      scene.clear();
    };
  }, [controls, onFailure, onReady]);

  return <div ref={mountRef} className="hero-portal-webgl" />;
};

export default HeroPortal3D;
