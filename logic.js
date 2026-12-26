// Pure game rules: no DOM code, so they are easy to test.
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function randomShift() {
  return { row: Math.random() < 0.5, index: Math.floor(Math.random() * 3), dir: Math.random() < 0.5 ? 1 : -1 };
}

// Cell numbers of a row or column, in order.
function lane(s) {
  return [0, 1, 2].map(k => s.row ? s.index * 3 + k : k * 3 + s.index);
}

function applyShift(board, s) {
  const next = [...board];
  const cells = lane(s);
  cells.forEach((from, k) => { next[cells[(k + s.dir + 3) % 3]] = board[from]; });
  return next;
}

function winners(board) {
  const found = LINES.filter(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  return { lines: found, players: [...new Set(found.map(l => board[l[0]]))] };
}

// A line made by placing a mark wins at once; otherwise the slide may happen.
function play(state, cell) {
  const board = [...state.board];
  board[cell] = state.turn;
  const moves = state.moves + 1;
  let result = winners(board);
  let { shift, anchored } = state;
  let finalBoard = board, slid = null;

  if (!result.players.length && moves % 3 === 0 && !state.still) {
    if (!anchored) {
      finalBoard = applyShift(board, shift);
      slid = shift;
      result = winners(finalBoard);
    }
    shift = randomShift();
    anchored = false;
  }

  let winner = null;
  if (result.players.length) winner = result.players.length > 1 ? "draw" : result.players[0];
  else if (finalBoard.every(Boolean)) winner = "draw";

  return { ...state, board: finalBoard, moves, shift, anchored, slid, winner,
           lines: result.lines, turn: state.turn === "X" ? "O" : "X" };
}

// Computer: win now, else avoid handing the opponent a win, else prefer strong cells.
function chooseMove(state) {
  const empty = s => s.board.map((v, i) => v ? null : i).filter(i => i !== null);
  const me = state.turn;
  const scored = empty(state).map(cell => {
    const after = play(state, cell);
    let score = [3,1,3,1,4,1,3,1,3][cell] + Math.random();
    if (after.winner === me) score += 1000;
    else if (after.winner && after.winner !== "draw") score -= 1000;
    else if (!after.winner && empty(after).some(c => play(after, c).winner === after.turn)) score -= 100;
    return { cell, score };
  });
  return scored.sort((a, b) => b.score - a.score)[0].cell;
}

if (typeof module !== "undefined") module.exports = { play, applyShift, winners, chooseMove, randomShift };
