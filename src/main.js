// import './style.css'
// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vite.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector('#counter'))

// import { encodeData } from "./engine/DataEncoder.js";
// import { buildGraph } from "./engine/GraphModel.js";
// import { mapGraphToScene } from "./engine/PatternMapper.js";
// import { renderNodes } from "./renderer/NodeRenderer.js";
// import { renderConnections } from "./renderer/ConnectionRenderer.js";
// import * as THREE from "three";


// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);
// camera.position.z = 30;

// const renderer = new THREE.WebGLRenderer({ antialias: false });
// renderer.setSize(innerWidth, innerHeight);
// document.body.appendChild(renderer.domElement);

// const inputData = "HELLO FROM VISUAL PATTERN";

// const encoded = encodeData(inputData);
// const graph = buildGraph(encoded);
// const mapped = mapGraphToScene(graph);

// renderNodes(scene, mapped.nodes);
// renderConnections(scene, mapped.connections);

// function animate() {
//   requestAnimationFrame(animate);
//   scene.rotation.y += 0.0015;
//   renderer.render(scene, camera);
// }
// animate();


// import * as THREE from "three";
// import { encodeData } from "./DataEncoder.js";
// import { buildGraph } from "./GraphModel.js";
// import { mapGraphToScene } from "./PatternMapper.js";
// import { renderNodes } from "./NodeRenderer.js";
// import { renderConnections } from "./ConnectionRenderer.js";

// // 1️⃣ Setup Three.js scene
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(
//   75,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   1000
// );
// camera.position.z = 20;

// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(window.innerWidth, window.innerHeight);
// document.body.appendChild(renderer.domElement);

// // 2️⃣ Encode your text into nodes
// const inputText = "Hello World Phase1";
// const encoded = encodeData(inputText);

// // 3️⃣ Build graph and map to scene positions
// const graph = buildGraph(encoded);
// const sceneGraph = mapGraphToScene(graph);

// // 4️⃣ Render nodes & connections
// renderNodes(scene, sceneGraph.nodes);
// renderConnections(scene, sceneGraph.connections);

// // 5️⃣ Simple animation loop (optional)
// function animate() {
//   requestAnimationFrame(animate);
//   renderer.render(scene, camera);
// }
// animate();

// // Optional: rotate camera around scene
// let angle = 0;
// function rotateCamera() {
//   angle += 0.01;
//   camera.position.x = Math.sin(angle) * 20;
//   camera.position.z = Math.cos(angle) * 20;
//   camera.lookAt(0, 0, 0);
//   requestAnimationFrame(rotateCamera);
// }
// rotateCamera();

// console.log("Animation ready. Graph nodes:", sceneGraph.nodes.length);

import * as THREE from "three";
import { encodeData } from "./engine/DataEncoder.js";
import { buildGraph } from "./engine/GraphModel.js";
import { mapGraphToScene } from "./engine/PatternMapper.js";
import { renderNodes } from "./renderer/NodeRenderer.js";
import { renderConnections } from "./renderer/ConnectionRenderer.js";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 30;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.style.margin = "0";
document.body.appendChild(renderer.domElement);

// Encode → Graph → Scene
const inputText = "HELLO FROM VISUAL PATTERN";
const encoded = encodeData(inputText);
const graph = buildGraph(encoded);
const mapped = mapGraphToScene(graph);

// Render
renderNodes(scene, mapped.nodes);
renderConnections(scene, mapped.connections);

// Animation
let angle = 0;
function animate() {
  requestAnimationFrame(animate);

  angle += 0.002;
  camera.position.x = Math.sin(angle) * 35;
  camera.position.z = Math.cos(angle) * 35;
  camera.lookAt(0, 0, 0); // 🔥 THIS IS CRITICAL

  renderer.render(scene, camera);
}

animate();

console.log("Nodes:", mapped.nodes.length);
