const assert = require("assert");
const { play, applyShift } = require("./logic.js");

const start = extra => ({ board: Array(9).fill(""), turn: "X", moves: 0, anchored: false,
  shift: { row: true, index: 0, dir: 1 }, winner: null, ...extra });
const run = (state, moves) => moves.reduce(play, state);

assert.deepStrictEqual(applyShift(["X","O","",...Array(6).fill("")], start().shift).slice(0, 3), ["","X","O"]);
assert.deepStrictEqual(run(start(), [0, 3, 1]).board.slice(0, 3), ["","X","X"]);
assert.deepStrictEqual(run(start({ still: true }), [0, 3, 1]).board.slice(0, 3), ["X","X",""]);
assert.deepStrictEqual(run(start({ anchored: true }), [0, 3, 1]).board.slice(0, 3), ["X","X",""]);
assert.strictEqual(run(start({ still: true }), [0, 3, 1, 4, 2]).winner, "X");
console.log("All tests passed");
