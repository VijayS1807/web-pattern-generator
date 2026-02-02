// import * as THREE from "three";
// export function renderConnections(scene, connections) {
//   const material = new THREE.LineBasicMaterial({
//     color: 0x667eea,
//     transparent: true,
//     opacity: 0.35
//   });

//   connections.forEach(c => {
//     const geometry = new THREE.BufferGeometry().setFromPoints([
//       new THREE.Vector3(c.from.x, c.from.y, c.from.z),
//       new THREE.Vector3(c.to.x, c.to.y, c.to.z)
//     ]);

//     scene.add(new THREE.Line(geometry, material));
//   });
// }


import * as THREE from "three";

export function renderConnections(scene, connections) {
  const material = new THREE.LineBasicMaterial({
    color: 0x667eea,
    transparent: true,
    opacity: 0.35
  });

  connections.forEach(c => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(c.from.x, c.from.y, c.from.z),
      new THREE.Vector3(c.to.x, c.to.y, c.to.z)
    ]);

    scene.add(new THREE.Line(geometry, material));
  });
}
