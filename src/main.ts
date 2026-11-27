import './style.css'
import * as THREE from 'three';

// 3D scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.add(new THREE.AmbientLight(0xfff5e4, 0.6));
const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.position.set(5, 10, 5);
scene.add(sun);
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x7ec850 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);
const crate = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xd98a4e })
);
crate.position.set(2, 0.5, -2);
scene.add(crate);

// avatar
const avatar = new THREE.Group();

const blueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6 });
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
const orangeMat = new THREE.MeshStandardMaterial({color: 0xf97316 });

const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.5, 8, 16), blueMat);
body.position.y = 0.7;
avatar.add(body);

const belly = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), whiteMat);
belly.scale.set(0.9, 1.1, 0.3);
belly.position.set(0, 0.65, 0.35);
avatar.add(belly);

const eyeGeo = new THREE.SphereGeometry(0.06, 12, 12);
const leftEye = new THREE.Mesh(eyeGeo, blackMat);
leftEye.position.set(-0.16, 0.9, 0.38);
const rightEye = new THREE.Mesh(eyeGeo, blackMat);
rightEye.position.set(0.16, 0.9, 0.38);
avatar.add(leftEye, rightEye);

const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 12), orangeMat);
beak.rotation.x = Math.PI / 2;
beak.position.set(0, 0.8, 0.52);
avatar.add(beak);

const footGeo = new THREE.SphereGeometry(0.14, 12, 12);
const leftFoot = new THREE.Mesh(footGeo, orangeMat);
leftFoot.scale.set(0.9, 0.4, 1.4);
leftFoot.position.set(-0.18, 0.06, 0.12);

const rightFoot = new THREE.Mesh(footGeo, orangeMat);
rightFoot.scale.set(0.9, 0.4, 1.4);
rightFoot.position.set(0.18, 0.06, 0.12);
avatar.add(leftFoot, rightFoot);

scene.add(avatar);

// raycaster
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const targetPosition = new THREE.Vector3();

// camera
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 5, 8);
camera.lookAt(0, 0, 0);

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// disable right click menu
renderer.domElement.addEventListener('contextmenu', (event) => {
  event.preventDefault();

  // normalize pixel coords to Three.js screen space
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObject(floor);

  if (hits.length > 0) {
    targetPosition.copy(hits[0].point);
  }
});

// animation loop
function animate() {
  requestAnimationFrame(animate);
  const speed = 0.05;
  const direction = targetPosition.clone().sub(avatar.position);
  const distance = direction.length();

  if (distance > 0.05) {
    avatar.lookAt(targetPosition);
    direction.normalize().multiplyScalar(Math.min(speed, distance));
    avatar.position.add(direction);
  }
  renderer.render(scene, camera);
}
animate();