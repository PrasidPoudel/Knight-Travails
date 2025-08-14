
---

# Knight Travails ♞

A JavaScript program that calculates the **shortest path** a chess knight can take between two squares on an 8×8 board. Uses **Breadth-First Search (BFS)** to guarantee the minimum number of moves and outputs the exact path taken.

---

## 📌 Example

```javascript
knightMoves([3, 3], [4, 3]);
// Output:
// You made it in 3 moves! Here's your path:
// [3,3]
// [5,4]
// [3,5]
// [4,3]
```

---

## ⚔️ Challenges

* Avoiding infinite loops by tracking visited positions.
* Handling **multiple valid shortest paths**.
* Preventing coordinate mix-ups (x vs y confusion).
* Choosing between prebuilding the board as a graph or generating moves on demand.

---

## 🧠 Lessons Learned

* BFS is ideal for shortest path problems on unweighted grids.
* Always verify outputs — different paths can still be correct.
* Small logic errors in move generation can cause big headaches.

---

## 📜 Future Ideas

* Visualize knight movements on a chessboard.
* Accept chess notation like `"a1"` instead of `[0,0]`.
* Return all shortest paths instead of just one.

---
