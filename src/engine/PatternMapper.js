// export function mapGraphToScene(graph) {
//   const nodes = graph.nodes.map((n, i) => {
//     const angle = i * 0.65;
//     const radius = 6 + n.norm * 10;

//     return {
//       id: n.id,
//       position: {
//         x: Math.cos(angle) * radius,
//         y: (i % 20) - 10,
//         z: Math.sin(angle) * radius
//       },
//       size: 0.2 + n.norm * 0.6
//     };
//   });

//   const connections = graph.edges.map(e => ({
//     from: nodes[e.from].position,
//     to: nodes[e.to].position
//   }));

//   return { nodes, connections };
// }

export function mapGraphToScene(graph) {
  const nodes = graph.nodes.map((n, i) => {
    const radius = 6 + n.norm * 10;
    return {
      id: n.id,
      position: {
        x: Math.cos(n.angle) * radius,
        y: (i % 20) - 10,
        z: Math.sin(n.angle) * radius
      },
      size: 0.2 + n.norm * 0.6
    };
  });

  const connections = graph.edges.map(e => ({
    from: nodes[e.from].position,
    to: nodes[e.to].position
  }));

  return { nodes, connections };
}
