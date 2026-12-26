const $ = id => document.getElementById(id);
const score = { X: 0, O: 0, draw: 0 };
let state, timer;

const cells = Array.from({ length: 9 }, (_, i) => {
  const b = document.createElement("button");
  b.addEventListener("click", () => move(i));
  $("board").appendChild(b);
  return b;
});

function newRound() {
  clearTimeout(timer);
  state = { board: Array(9).fill(""), turn: "X", moves: 0, shift: randomShift(),
            anchored: false, still: $("kind").value === "still", anchors: { X: 1, O: 1 }, winner: null, lines: [], slid: null };
  render();
}

const cpuTurn = () => $("mode").value === "cpu" && state.turn === "O" && !state.winner;

function move(i, fromCpu = false) {
  if (state.winner || state.board[i]) return;
  if (!fromCpu && cpuTurn()) return;
  state = play(state, i);
  if (state.winner) score[state.winner]++;
  render();
  if (cpuTurn()) timer = setTimeout(() => move(chooseMove(state), true), 700);
}

function render() {
  const s = state.shift;
  const left = 3 - (state.moves % 3);
  const due = !state.winner && !state.still && !state.anchored && left === 1 ? lane(s) : [];
  const moved = state.slid ? lane(state.slid) : [];
  const way = s.row ? (s.dir > 0 ? "right" : "left") : (s.dir > 0 ? "down" : "up");

  cells.forEach((b, i) => {
    const mark = state.board[i];
    b.textContent = mark;
    b.className = mark;
    if (due.includes(i)) b.classList.add("due");
    if (state.lines.some(l => l.includes(i))) b.classList.add("win");
    if (moved.includes(i)) b.classList.add("slid");
    b.setAttribute("aria-disabled", Boolean(mark || state.winner || cpuTurn()));
    b.setAttribute("aria-label", `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}: ${mark || "empty"}`);
  });

  $("status").textContent = state.winner
    ? (state.winner === "draw" ? "Draw" : `${state.winner} wins`)
    : `${state.turn}'s turn`;
  $("forecast").textContent = state.winner ? "Start a new round to play again."
    : state.still ? "Classic rules: the board does not move."
    : state.anchored ? `Anchored: the next slide is cancelled (${left} to go).`
    : `${s.row ? "Row" : "Column"} ${s.index + 1} slides ${way} ${left === 1 ? "after this move" : `in ${left} moves`}.`;
  const player = $("mode").value === "cpu" ? "X" : state.turn;
  $("anchor").textContent = `Anchor (${state.anchors[player]} left)`;
  $("anchor").disabled = Boolean(state.winner || state.still || state.anchored || !state.anchors[state.turn] || cpuTurn());
  $("scoreX").textContent = score.X;
  $("scoreO").textContent = score.O;
  $("scoreD").textContent = score.draw;
}

function resetMatch() {
  score.X = score.O = score.draw = 0;
  newRound();
}

$("anchor").addEventListener("click", () => {
  state.anchored = true;
  state.anchors[state.turn]--;
  state.slid = null;
  render();
});
$("new").addEventListener("click", newRound);
$("mode").addEventListener("change", resetMatch);
$("kind").addEventListener("change", resetMatch);
newRound();
