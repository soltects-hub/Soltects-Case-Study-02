/* VOLTERRA ENERGY — hero 3D scene. Narrowly scoped to the homepage hero canvas only.
   Loaded via dynamic import from main.js; never blocks render, never required for
   content. Only loaded when reduced motion is off and the viewport is >=768px
   (see initHeroScene() in main.js), so every effect below can assume motion is
   welcome — reduced-motion users never execute this module at all. */
import * as THREE from '/js/vendor/three/three.module.min.js';

// A small radial-gradient canvas texture used as an additive glow sprite — far
// cheaper than a full bloom post-processing pass, and sufficient for a single
// centered light source.
function buildGlowTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(197,232,108,0.9)');
  grad.addColorStop(0.4, 'rgba(197,232,108,0.35)');
  grad.addColorStop(1, 'rgba(197,232,108,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

export function initHeroScene(canvas) {
  const scene = new THREE.Scene();
  const baseZ = 7;
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0.4, baseZ);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const lime = new THREE.Color('#C5E86C');
  const stone = new THREE.Color('#8A9993');

  const group = new THREE.Group();
  scene.add(group);

  // Dramatic lighting: a real lit solid core (MeshStandardMaterial) catches
  // highlights from the point light, so the center genuinely shades rather
  // than reading as a flat, unlit color — the surrounding wireframe shells
  // keep the brand's existing geometric, minimal aesthetic.
  const litCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 2),
    new THREE.MeshStandardMaterial({ color: lime, emissive: lime, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.1 })
  );
  group.add(litCore);

  const keyLight = new THREE.PointLight(0xffffff, 2.4, 14, 2);
  keyLight.position.set(2.4, 2, 3.5);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(lime, 1.6, 12, 2);
  rimLight.position.set(-2.2, -1.4, -2.5);
  scene.add(rimLight);
  scene.add(new THREE.AmbientLight(0x1a2e2a, 1));

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: buildGlowTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(4.6, 4.6, 1);
  group.add(glow);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.6, 1),
    new THREE.MeshBasicMaterial({ color: lime, wireframe: true, transparent: true, opacity: 0.85 })
  );
  group.add(core);

  const outer = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.6, 0),
    new THREE.MeshBasicMaterial({ color: stone, wireframe: true, transparent: true, opacity: 0.25 })
  );
  group.add(outer);

  const ringGeo = new THREE.TorusGeometry(3.4, 0.01, 8, 96);
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: lime, transparent: true, opacity: 0.4 }));
  ring.rotation.x = Math.PI / 2.3;
  group.add(ring);

  const particleCount = 180;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const radius = 3 + Math.random() * 2.2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeo, new THREE.PointsMaterial({ color: lime, size: 0.025, transparent: true, opacity: 0.6 }));
  scene.add(particles);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let rafId = null;
  let visible = true;
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }, { threshold: 0 });
  io.observe(canvas);

  // Sophisticated entrance: the scene arrives scaled down and further away,
  // then settles into place — "the opening shot of a high-budget tech film"
  // rather than appearing instantly at full size. Driven through plain numeric
  // state (entranceT, scrollT) that animate() composes into final transforms
  // each frame, rather than letting GSAP and the render loop fight over the
  // same Three.js object properties directly.
  const gsap = window.gsap;
  let entranceT = gsap ? 0 : 1;
  if (gsap) {
    gsap.to({ v: 0 }, {
      v: 1, duration: 2.2, ease: 'power3.out',
      onUpdate: function () { entranceT = this.targets()[0].v; }
    });
  }

  // Scroll-controlled camera: as the hero scrolls out of view, the camera
  // slowly dollies in toward the core and the scene rotates slightly further,
  // a cheap but genuine "camera movement" rather than a static render.
  let scrollT = 0;
  if (gsap && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: canvas.closest('.hero-volt'),
      start: 'top top',
      end: 'bottom top',
      scrub: 0.4,
      onUpdate: (self) => { scrollT = self.progress; }
    });
  }

  const clock = new THREE.Clock();
  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!visible) return;
    const t = clock.getElapsedTime();
    const scale = 0.5 + entranceT * 0.5;
    group.scale.setScalar(scale);
    group.rotation.y = t * 0.08 + scrollT * 0.6;
    group.rotation.x = Math.sin(t * 0.15) * 0.08;
    particles.rotation.y = -t * 0.03;
    ring.rotation.z = t * 0.05;
    camera.position.z = (baseZ + 4.5) - entranceT * 4.5 - scrollT * 2.4;
    const glowPulse = 1 + Math.sin(t * 0.6) * 0.06;
    glow.scale.set(4.6 * glowPulse, 4.6 * glowPulse, 1);
    litCore.rotation.y = -t * 0.12;
    renderer.render(scene, camera);
  }
  animate();
  canvas.setAttribute('data-ready', 'true');

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!rafId) { animate(); }
  });
}
