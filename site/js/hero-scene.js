/* VOLTERRA ENERGY — hero 3D scene. Narrowly scoped to the homepage hero canvas only.
   Loaded via dynamic import from main.js; never blocks render, never required for content. */
import * as THREE from '/js/vendor/three/three.module.min.js';

export function initHeroScene(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0.4, 7);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const lime = new THREE.Color('#C5E86C');
  const stone = new THREE.Color('#8A9993');

  const group = new THREE.Group();
  scene.add(group);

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

  const clock = new THREE.Clock();
  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!visible) return;
    const t = clock.getElapsedTime();
    group.rotation.y = t * 0.08;
    group.rotation.x = Math.sin(t * 0.15) * 0.08;
    particles.rotation.y = -t * 0.03;
    ring.rotation.z = t * 0.05;
    renderer.render(scene, camera);
  }
  animate();
  canvas.setAttribute('data-ready', 'true');

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!rafId) { animate(); }
  });
}
