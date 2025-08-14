let X = [2, 1, -1, -2, -2, -1, 1, 2];
let Y = [1, 2, 2, 1, -1, -2, -2, -1];
class Graph {
  constructor() {
    this.list = {};
  }
  addNode(node) {
    this.list[node] = [];
  }
  addEdge(fromNode, toNode) {
    this.list[toNode].push(fromNode);
  }
}

let visitedNode = [];
let CurrentVertex;
let ChessGraph = new Graph();

function KnightMoves([StartingX, StartingY], [FinalX, FinalY]) {
  if (StartingX < 0 || StartingX > 7 || StartingY < 0 || StartingY > 7) return;
  else if (FinalX < 0 || FinalX > 7 || FinalY < 0 || FinalY > 7) return;
  if (StartingX === FinalX && StartingY === FinalY)
    return [StartingX, StartingY];
  DFS([StartingX, StartingY], [FinalX, FinalY]);
  let Path = BFS([FinalX, FinalY]);
  const array = [];
  let lastKey = `[${FinalX}, ${FinalY}]`;
  array.push(lastKey);
  while (lastKey !== `[${StartingX}, ${StartingY}]`) {
    let Key = Object.keys(Path.list).find((key) =>
      Path.list[key].includes(lastKey)
    );
    array.push(Key);
    lastKey = Key;
  }
  array.reverse();
  return array;
}

function DFS([StartingX, StartingY], [FinalX, FinalY]) {
  if (StartingX < 0 || StartingX > 7 || StartingY < 0 || StartingY > 7)
    return -1;
  else if (FinalX < 0 || FinalX > 7 || FinalY < 0 || FinalY > 7) return 0;
  if (StartingX === FinalX && StartingY === FinalY) return 1;
  if (visitedNode.length) {
    CurrentVertex = visitedNode.includes(`[${StartingX},${StartingY}]`);
  }
  if (CurrentVertex === true) return 2;
  ChessGraph.addNode(`[${StartingX}, ${StartingY}]`);
  visitedNode.push(`[${StartingX},${StartingY}]`);
  for (let i = 0; i < X.length; i++) {
    let newX = StartingX + X[i];
    let newY = StartingY + Y[i];
    if (newX > 7 || newX < 0 || newY < 0 || newY > 7) continue;
    ChessGraph.addEdge(`[${newX}, ${newY}]`, `[${StartingX}, ${StartingY}]`);
  }
  for (let i = 0; i < X.length; i++) {
    DFS([StartingX + X[i], StartingY + Y[i]], [FinalX, FinalY]);
  }
}
function BFS([FinalX, FinalY]) {
  let Path = new Graph();
  let queque = [];
  visitedNode = [];
  queque.push(Object.keys(ChessGraph.list)[0]);
  while (queque.length) {
    let DeletedVertex = queque.shift();
    if (visitedNode.includes(DeletedVertex)) continue;
    Path.addNode(DeletedVertex);
    visitedNode.push(DeletedVertex);
    if (DeletedVertex === `[${FinalX}, ${FinalY}]`) {
      Path.addNode(DeletedVertex);
      return Path;
    }
    for (let i = 0; i < ChessGraph.list[DeletedVertex].length; i++) {
      let element = ChessGraph.list[DeletedVertex][i];
      Path.addEdge(element, DeletedVertex);
      if (element === `[${FinalX}, ${FinalY}]`) return Path;
      queque.push(element);
    }
  }
}

let ShortestPath = KnightMoves([0,0], [7,7]);
console.log(
  `Congratulations you made it in ${
    ShortestPath.length - 1
  } moves! Here's your Path`
);
ShortestPath.forEach((element) => console.log(element));
