// import * as THREE from "three";
// export function renderNodes(scene, nodes) {
//   const geometry = new THREE.BufferGeometry();
//   const positions = [];

//   nodes.forEach(n => {
//     positions.push(n.position.x, n.position.y, n.position.z);
//   });

//   geometry.setAttribute(
//     "position",
//     new THREE.Float32BufferAttribute(positions, 3)
//   );

//   const material = new THREE.PointsMaterial({
//     color: 0x00c8ff,
//     size: 0.35
//   });

//   const points = new THREE.Points(geometry, material);
//   scene.add(points);
// }

import * as THREE from "three";

export function renderNodes(scene, nodes) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];

  nodes.forEach(n => {
    positions.push(n.position.x, n.position.y, n.position.z);
  });

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0x00c8ff,
    size: 0.35
  });

  scene.add(new THREE.Points(geometry, material));
}
