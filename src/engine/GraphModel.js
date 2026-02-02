// export function buildGraph(encoded) {
//   const nodes = [];
//   const edges = [];

//   encoded.forEach((e, i) => {
//     nodes.push({
//       id: i,
//       value: e.value,
//       norm: e.norm
//     });

//     if (i > 0) {
//       edges.push({
//         from: i - 1,
//         to: i,
//         strength: e.norm
//       });
//     }
//   });

//   return { nodes, edges };
// }

export function buildGraph(encodedNodes) {
  const nodes = [];
  const edges = [];

  encodedNodes.forEach((e, i) => {
    nodes.push({
      id: i,
      value: e.originalByte,
      norm: e.brightness,
      angle: e.angle
    });

    if (i > 0) {
      edges.push({
        from: i - 1,
        to: i,
        strength: e.brightness
      });
    }
  });

  return { nodes, edges };
}
