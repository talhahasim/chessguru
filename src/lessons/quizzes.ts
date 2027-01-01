import type { Lesson } from "../types";

/**
 * "Brilliant or blunder?" quizzes. The last move is the question; the video never shows the answer
 * (no badge, no eval swing). Viewers answer in the comments and scripts/reply-comments.ts replies.
 * `answer` must match Stockfish (checked by npm run validate).
 */

export const quizScholarsNf6: Lesson = {
  id: "quiz-scholars-nf6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #1",
  hero: "b",
  bookPlies: 4,
  hook: ["Black attacks the *queen*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Nc6", "Qh5"], say: "White's queen comes out *early*." },
    { moves: ["Nf6"], say: "Knight to f6 hits the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizNoahsArkQxd4: Lesson = {
  id: "quiz-noahs-ark-qxd4",
  kind: "quiz",
  answer: "blunder",
  band: "900-1500",
  title: "Brilliant or Blunder #3",
  hero: "w",
  startFen: "r1bqkbnr/2p2ppp/p1np4/1p2p3/3PP3/1B3N2/PPP2PPP/RNBQK2R b KQkq - 1 6",
  hook: ["White wins the pawn *back*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nxd4", "Nxd4", "exd4"], say: "Black trades knights and grabs *d4*." },
    { moves: ["Qxd4"], say: "Queen takes it back. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizRetiQd8: Lesson = {
  id: "quiz-reti-qd8",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #4",
  hero: "w",
  startFen: "rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/R3KBNR w KQkq - 0 8",
  hook: ["Queen check... into the *king*?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["O-O-O", "Nxe4"], say: "White castles. Black grabs a *knight*." },
    { moves: ["Qd8+"], say: "Queen to d8, *check*! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizEnglundBc3: Lesson = {
  id: "quiz-englund-bc3",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #5",
  hero: "w",
  startFen: "r1b1kbnr/ppppqppp/2n5/4P3/5B2/5N2/PPP1PPPP/RN1QKB1R b KQkq - 4 4",
  hook: ["White *hunts* the queen.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qb4+", "Bd2", "Qxb2"], say: "Black checks and grabs the pawn on *b2*." },
    { moves: ["Bc3"], say: "Bishop to c3 attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizLegalNxe5: Lesson = {
  id: "quiz-legal-nxe5",
  kind: "quiz",
  answer: "brilliant",
  band: "300-600",
  title: "Brilliant or Blunder #6",
  hero: "w",
  startFen: "rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 3",
  hook: ["The knight *ignores* the pin!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bg4", "Nc3", "g6"], say: "Black pins the knight to the *queen*." },
    { moves: ["Nxe5"], say: "Knight takes e5 and leaves the *queen*. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizElephantNxd5: Lesson = {
  id: "quiz-elephant-nxd5",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #7",
  hero: "w",
  startFen: "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
  hook: ["A free *pawn* in the center?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nbd7", "cxd5", "exd5"], say: "The pawn on d5 looks *loose*." },
    { moves: ["Nxd5"], say: "Knight grabs it. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFriedLiverNxf7: Lesson = {
  id: "quiz-fried-liver-nxf7",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #8",
  hero: "w",
  startFen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  hook: ["A *knight* for one pawn?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Ng5", "d5", "exd5", "Nxd5"], say: "White attacks f7. Black takes back on *d5*." },
    { moves: ["Nxf7"], say: "Knight takes f7 and gives itself up. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBlackburneNxf7: Lesson = {
  id: "quiz-blackburne-nxf7",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #9",
  hero: "w",
  startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
  hook: ["A fork on *queen* and *rook*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nd4", "Nxe5", "Qg5"], say: "White grabs e5. Black's queen comes *out*." },
    { moves: ["Nxf7"], say: "Knight forks the queen and the rook. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizLaskerUnderpromotion: Lesson = {
  id: "quiz-lasker-fxg1n",
  kind: "quiz",
  answer: "brilliant",
  band: "900-1500",
  title: "Brilliant or Blunder #10",
  hero: "b",
  startFen: "rnbqk1nr/ppp2ppp/8/4P3/1bP5/4p3/PP1B1PPP/RN1QKBNR w KQkq - 0 6",
  hook: ["A pawn becomes a *knight*?!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bxb4", "exf2+", "Ke2"], say: "White takes the bishop. The pawn gives *check*." },
    { moves: ["fxg1=N+"], say: "The pawn takes and becomes a *knight*, not a queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFoolsG4: Lesson = {
  id: "quiz-fools-g4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #11",
  hero: "w",
  hook: ["Two pawn moves to *attack*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["f3", "e5"], say: "White opens with a *strange* pawn move." },
    { moves: ["g4"], say: "Another pawn up. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizSiberianNd4: Lesson = {
  id: "quiz-siberian-nd4",
  kind: "quiz",
  answer: "brilliant",
  band: "900-1500",
  title: "Brilliant or Blunder #12",
  hero: "b",
  startFen: "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq - 4 8",
  hook: ["Our knight is *attacked*...", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qe2", "Ng4", "h3"], say: "White kicks our knight with *h3*." },
    { moves: ["Nd4"], say: "Knight to d4 attacks the *queen*. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPetrovNf6: Lesson = {
  id: "quiz-petrov-nf6",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #13",
  hero: "b",
  startFen: "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["Just pull the *knight* back?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nxe5", "Nxe4", "Qe2"], say: "Both sides grab a pawn. White's queen *pins* our knight." },
    { moves: ["Nf6"], say: "Knight back to f6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizMagnusBxf7: Lesson = {
  id: "quiz-magnus-bxf7",
  kind: "quiz",
  answer: "brilliant",
  band: "900-1500",
  title: "Brilliant or Blunder #14",
  hero: "w",
  startFen: "r1bqkb1r/pp2pp1p/2np1np1/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq - 0 7",
  hook: ["A bishop for *one pawn*?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nxc6", "bxc6", "e5", "dxe5"], say: "We push e5. Black takes the pawn." },
    { moves: ["Bxf7+"], say: "Bishop takes f7, *check*! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFishingHxg4: Lesson = {
  id: "quiz-fishing-hxg4",
  kind: "quiz",
  answer: "blunder",
  band: "900-1500",
  title: "Brilliant or Blunder #15",
  hero: "w",
  startFen: "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  hook: ["A *free* knight!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["O-O", "Ng4", "h3", "h5"], say: "Black's knight jumps in. We kick it, and Black plays *h5*." },
    { moves: ["hxg4"], say: "We take the free knight. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizTraxlerBxf2: Lesson = {
  id: "quiz-traxler-bxf2",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #16",
  hero: "b",
  startFen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  hook: ["Ignore the *fork*?!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Ng5", "Bc5", "Nxf7"], say: "White's knight forks our *queen* and *rook*." },
    { moves: ["Bxf2+"], say: "Bishop takes f2, *check*! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizStaffordBg5: Lesson = {
  id: "quiz-stafford-bg5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #17",
  hero: "w",
  startFen: "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["Pin the knight to the *queen*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nxe5", "Nc6", "Nxc6", "dxc6", "d3", "Bc5"], say: "The Stafford Gambit. Black's bishop aims at *f2*." },
    { moves: ["Bg5"], say: "Bishop pins the knight to the *queen*. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizHalosarNb5: Lesson = {
  id: "quiz-halosar-nb5",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #18",
  hero: "w",
  startFen: "rnb1kb1r/ppp1pppp/5n2/8/3q4/2N2Q2/PPP3PP/R1B1KBNR w KQkq - 0 6",
  hook: ["Leave the queen *hanging*?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Be3", "Qb4", "O-O-O", "Bg4"], say: "Black's bishop attacks our *queen*." },
    { moves: ["Nb5"], say: "We ignore it: knight to b5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizLaskerBxb4: Lesson = {
  id: "quiz-lasker-bxb4",
  kind: "quiz",
  answer: "blunder",
  band: "900-1500",
  title: "Brilliant or Blunder #19",
  hero: "w",
  startFen: "rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
  hook: ["A *free* bishop.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["dxe5", "d4", "e3", "Bb4+", "Bd2", "dxe3"], say: "Black gambits a pawn and checks with the *bishop*." },
    { moves: ["Bxb4"], say: "We take the bishop. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKieningerAxb4: Lesson = {
  id: "quiz-kieninger-axb4",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #20",
  hero: "w",
  startFen: "r1bqkb1r/pppp1ppp/2n5/4P3/2P3n1/5N2/PP2PPPP/RNBQKB1R w KQkq - 3 5",
  hook: ["Black left a bishop *hanging*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bf4", "Bb4+", "Nbd2", "Qe7", "a3", "Ngxe5"], say: "Black's queen lines up on the *e-file*." },
    { moves: ["axb4"], say: "We grab the bishop. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCaroSmotheredNgf6: Lesson = {
  id: "quiz-caro-smothered-ngf6",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #21",
  hero: "b",
  startFen: "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",
  hook: ["Black just *develops*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qe2"], say: "White's queen goes to *e2*." },
    { moves: ["Ngf6"], say: "Knight to f6, a normal move. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQgaCxb5: Lesson = {
  id: "quiz-qga-cxb5",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #22",
  hero: "b",
  startFen: "rnbqkbnr/p3pppp/2p5/1p6/P1pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 5",
  hook: ["Black keeps the *extra pawn*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["axb5"], say: "White hits the pawn chain on *b5*." },
    { moves: ["cxb5"], say: "Black takes back. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFromNc3: Lesson = {
  id: "quiz-from-nc3",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #23",
  hero: "w",
  startFen: "rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPPPP1PP/RNBQKBNR w KQkq - 0 3",
  hook: ["White is a *pawn up*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["exd6", "Bxd6"], say: "White grabs a pawn. The bishop eyes the *king*." },
    { moves: ["Nc3"], say: "Knight to c3 develops. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizDamianoNxe5: Lesson = {
  id: "quiz-damiano-nxe5",
  kind: "quiz",
  answer: "brilliant",
  band: "300-600",
  title: "Brilliant or Blunder #24",
  hero: "w",
  startFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
  hook: ["White gives the *knight* away?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["f6"], say: "Black defends e5 with the *f-pawn*." },
    { moves: ["Nxe5"], say: "Knight takes e5 anyway. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizStauntonRh6: Lesson = {
  id: "quiz-staunton-rh6",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #25",
  hero: "b",
  startFen: "rnbqkbnr/ppppp3/8/6pp/3P1p2/4P1B1/PPP2PPP/RN1QKBNR w KQkq - 0 6",
  hook: ["Black's rook joins the *attack*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bd3"], say: "White's bishop aims at *g6*." },
    { moves: ["Rh6"], say: "Rook to h6, guarding the king side. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFrenchNxd4: Lesson = {
  id: "quiz-french-nxd4",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #26",
  hero: "b",
  startFen: "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQK2R b KQkq - 4 6",
  hook: ["Black grabs a *free pawn*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["cxd4", "cxd4"], say: "Pawns trade. The pawn on *d4* looks weak." },
    { moves: ["Nxd4"], say: "Knight takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizTarraschQd7: Lesson = {
  id: "quiz-tarrasch-qd7",
  kind: "quiz",
  answer: "blunder",
  band: "900-1500",
  title: "Brilliant or Blunder #27",
  hero: "b",
  startFen: "r2q1rk1/2p1bppp/p1n1b3/1p1pP3/4n3/1BP2N2/PP3PPP/RNBQR1K1 w - - 3 11",
  hook: ["Black guards the *bishop*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nd4"], say: "White's knight jumps to *d4*." },
    { moves: ["Qd7"], say: "Queen to d7 guards e6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};


export const quizPhilidorDxe5: Lesson = {
  id: "quiz-philidor-dxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #28",
  hero: "b",
  startFen: "r1bqk1nr/pppnbppp/3p4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq - 3 5",
  hook: ["Black just takes *back*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["dxe5"], say: "White trades in the *center*." },
    { moves: ["dxe5"], say: "Pawn takes back. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizViennaNf6: Lesson = {
  id: "quiz-vienna-nf6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #29",
  hero: "b",
  startFen: "rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N5/PPPP1PPP/R1BQK1NR w KQkq - 0 4",
  hook: ["Knight runs *back*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qh5"], say: "White's queen attacks the *knight*." },
    { moves: ["Nf6"], say: "Knight back to f6 hits the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizOwenF5: Lesson = {
  id: "quiz-owen-f5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #30",
  hero: "b",
  startFen: "rn1qkbnr/pbpppppp/1p6/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 1 3",
  hook: ["Black hits the *center*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bd3"], say: "White's bishop guards *e4*." },
    { moves: ["f5"], say: "Pawn to f5 attacks it. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKotovNxf7: Lesson = {
  id: "quiz-kotov-nxf7",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #31",
  hero: "w",
  startFen: "rnbqkb1r/ppp1pppp/8/3nN3/3P4/8/PPP2PPP/RNBQKB1R b KQkq - 0 5",
  hook: ["White gives the *knight* away?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nd7"], say: "Black wants to trade knights." },
    { moves: ["Nxf7"], say: "Knight takes f7! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};



export const quizTwoKnightsH6: Lesson = {
  id: "quiz-twoknights-h6",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #32",
  hero: "b",
  startFen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  hook: ["Black kicks the *knight*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Ng5"], say: "White's knight jumps to *g5*." },
    { moves: ["h6"], say: "Pawn to h6 attacks it. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizLondonQxb2: Lesson = {
  id: "quiz-london-qxb2",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #33",
  hero: "b",
  startFen: "rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 1 4",
  hook: ["Black grabs a *free pawn*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nc3"], say: "White leaves *b2* open." },
    { moves: ["Qxb2"], say: "Queen takes b2. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizDutchGxh4: Lesson = {
  id: "quiz-dutch-gxh4",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #34",
  hero: "b",
  startFen: "rnbqkbnr/ppppp3/7p/5pp1/3P3B/8/PPP1PPPP/RN1QKBNR w KQkq - 0 4",
  hook: ["Black wins a *bishop*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4"], say: "White ignores the attack on h4." },
    { moves: ["gxh4"], say: "Pawn takes the bishop. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBerlinNxb5: Lesson = {
  id: "quiz-berlin-nxb5",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #35",
  hero: "b",
  startFen: "r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq - 2 6",
  hook: ["Black takes the *free* bishop.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nxe5"], say: "White's knight grabs *e5*." },
    { moves: ["Nxb5"], say: "Knight takes the bishop. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};


export const quizFrenchBxh7: Lesson = {
  id: "quiz-french-bxh7",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #36",
  hero: "w",
  startFen: "r1bqk2r/pp1n1ppp/2n1p3/2bpP3/5B2/2NB1N2/PPP2PPP/R2QK2R b KQkq - 1 8",
  hook: ["White gives the *bishop* away?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["O-O"], say: "Black castles to safety." },
    { moves: ["Bxh7+"], say: "Bishop takes h7, check! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianNxe5: Lesson = {
  id: "quiz-italian-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #37",
  hero: "b",
  startFen: "r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq - 0 4",
  hook: ["Black takes back the *pawn*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d6", "dxe5"], say: "White grabs the pawn on *e5*." },
    { moves: ["Nxe5"], say: "Knight takes it back. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFrenchAdvNxd4: Lesson = {
  id: "quiz-french-adv-nxd4",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #38",
  hero: "b",
  startFen: "r1b1kbnr/pp3ppp/1qn1p3/3pP3/3p4/2PB1N2/PP3PPP/RNBQK2R w KQkq - 0 7",
  hook: ["Black wins the *d4* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["cxd4"], say: "White takes back on *d4*." },
    { moves: ["Nxd4"], say: "Knight grabs the pawn. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizDragonNxe4: Lesson = {
  id: "quiz-dragon-nxe4",
  kind: "quiz",
  answer: "blunder",
  band: "600-900",
  title: "Brilliant or Blunder #39",
  hero: "b",
  startFen: "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 3 9",
  hook: ["Black grabs the *e4* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4"], say: "White's bishop comes to *c4*." },
    { moves: ["Nxe4"], say: "Knight takes e4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianWhiteNxe5: Lesson = {
  id: "quiz-italian-white-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #40",
  hero: "w",
  startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["White grabs a *free* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "Bc5"], say: "Both bishops come out." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScandiQxd4: Lesson = {
  id: "quiz-scandi-qxd4",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #41",
  hero: "b",
  startFen: "rn1qkb1r/ppp1pppp/5n2/8/3P2b1/2N2N1P/PPP2PP1/R1BQKB1R b KQkq - 0 6",
  hook: ["Black's queen grabs *d4*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bxf3", "Qxf3"], say: "Black trades on *f3*." },
    { moves: ["Qxd4"], say: "Queen takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizRuyBirdNxe5: Lesson = {
  id: "quiz-ruy-bird-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #42",
  hero: "w",
  startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["White takes the *e5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bb5", "Nd4"], say: "Black's knight jumps to *d4*." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPhilidorNg5: Lesson = {
  id: "quiz-philidor-ng5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #43",
  hero: "w",
  startFen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
  hook: ["White attacks *f7*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "Nc6"], say: "Both sides develop." },
    { moves: ["Ng5"], say: "Knight jumps to g5, eyeing *f7*. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQgNc6: Lesson = {
  id: "quiz-qg-nc6",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #44",
  hero: "b",
  startFen: "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
  hook: ["Black just develops the *knight*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["c4", "Bf5", "Qb3"], say: "White's queen comes to *b3*." },
    { moves: ["Nc6"], say: "Knight to c6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScholarQb3: Lesson = {
  id: "quiz-scholar-qb3",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #45",
  hero: "w",
  startFen: "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
  hook: ["White hits *f7* again.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qf3", "Nf6"], say: "Black blocks the queen." },
    { moves: ["Qb3"], say: "Queen to b3, hitting f7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizJeromeBxf7: Lesson = {
  id: "quiz-jerome-bxf7",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #46",
  hero: "w",
  startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["White gives up the *bishop*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "Bc5"], say: "Both bishops come out." },
    { moves: ["Bxf7+"], say: "Bishop takes f7, check! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPhilidorNxe5: Lesson = {
  id: "quiz-philidor-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #47",
  hero: "w",
  startFen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
  hook: ["White grabs the *e5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "h6"], say: "Black plays a slow pawn move." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBishopsG6: Lesson = {
  id: "quiz-bishops-g6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #48",
  hero: "b",
  startFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
  hook: ["Black attacks the *queen*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "Bc5", "Qh5"], say: "White's queen comes out early." },
    { moves: ["g6"], say: "Pawn to g6 hits the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizVeresovNxd5: Lesson = {
  id: "quiz-veresov-nxd5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #49",
  hero: "w",
  startFen: "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
  hook: ["White grabs the *d5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nc3", "d5", "Bg5", "Nbd7"], say: "White pins the knight on *f6*." },
    { moves: ["Nxd5"], say: "Knight takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizRuyNxe5Qd4: Lesson = {
  id: "quiz-ruy-nxe5-qd4",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #50",
  hero: "w",
  startFen: "r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5",
  hook: ["White wins a *free* pawn?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bxc6", "dxc6"], say: "White trades on *c6*." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizEarlyQueenQxe5: Lesson = {
  id: "quiz-early-queen-qxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #51",
  hero: "w",
  startFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
  hook: ["White's queen grabs *e5*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qh5", "Qe7", "Bc4", "Nf6"], say: "Black's knight hits the *queen*." },
    { moves: ["Qxe5"], say: "Queen takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCaroQxd4: Lesson = {
  id: "quiz-caro-qxd4",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #52",
  hero: "b",
  startFen: "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4",
  hook: ["Black's queen grabs *d4*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nf6", "Qd3"], say: "White's queen guards *d4*." },
    { moves: ["Qxd4"], say: "Queen takes d4 anyway. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQe7Nxe5: Lesson = {
  id: "quiz-qe7-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #53",
  hero: "w",
  startFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
  hook: ["White takes the *e5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nf3", "Qe7"], say: "Black's queen comes out early." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianNg5Hang: Lesson = {
  id: "quiz-italian-ng5-hang",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #54",
  hero: "w",
  startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  hook: ["White goes for *f7*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Bc4", "Bc5"], say: "Both bishops come out." },
    { moves: ["Ng5"], say: "Knight jumps to g5, hitting *f7*. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFourKnightsNxe5: Lesson = {
  id: "quiz-four-knights-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #55",
  hero: "w",
  startFen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  hook: ["White grabs the *e5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Nc3", "Bc5"], say: "Black's bishop eyes *f2*." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFredG5: Lesson = {
  id: "quiz-fred-g5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #56",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Black defends the *f5* pawn.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "f5", "exf5"], say: "White takes on *f5*." },
    { moves: ["g5"], say: "Pawn to g5 protects it. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBudapestNe3: Lesson = {
  id: "quiz-budapest-ne3",
  kind: "quiz",
  answer: "brilliant",
  band: "600-900",
  title: "Brilliant or Blunder #57",
  hero: "b",
  startFen: "rnbqkb1r/pppp1ppp/5n2/4p3/3P4/8/PPPNPPPP/R1BQKBNR w KQkq - 0 3",
  hook: ["Black drops a *knight*?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["dxe5", "Ng4", "h3"], say: "White kicks the knight with *h3*." },
    { moves: ["Ne3"], say: "Knight jumps to e3! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQh5Ke7: Lesson = {
  id: "quiz-qh5-ke7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #58",
  hero: "b",
  startFen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
  hook: ["Black's *king* steps up.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["Qh5"], say: "White's queen attacks *e5*." },
    { moves: ["Ke7"], say: "King to e7 guards it. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBudapestE4: Lesson = {
  id: "quiz-budapest-e4",
  kind: "quiz",
  answer: "blunder",
  band: "300-600",
  title: "Brilliant or Blunder #59",
  hero: "w",
  startFen: "rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
  hook: ["White grabs the *centre*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d5", "Bc5"], say: "Black's bishop aims at *f2*." },
    { moves: ["e4"], say: "Pawn to e4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQxf7NoBishop: Lesson = {
  id: "quiz-qxf7-no-bishop",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #60",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["White takes *f7* with check!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Qh5", "Nc6"], say: "White's queen comes out early." },
    { moves: ["Qxf7+"], say: "Queen takes f7, check! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizG5F6: Lesson = {
  id: "quiz-g5-f6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #61",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Black builds a pawn *wall*.", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "g5", "d4"], say: "White takes the *centre*." },
    { moves: ["f6"], say: "Pawn to f6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScandiKe2: Lesson = {
  id: "quiz-scandi-ke2",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #62",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["The *king* steps up!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "d5", "exd5", "Qxd5"], say: "Black's queen takes back on *d5*." },
    { moves: ["Ke2"], say: "King to e2. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};


export const quizQf3Nd4: Lesson = {
  id: "quiz-qf3-nd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #63",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Knight vs *queen*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Nc6", "Qf3"], say: "White's queen comes out *early*." },
    { moves: ["Nd4"], say: "Knight to d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizF5G5: Lesson = {
  id: "quiz-f5-g5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #64",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Saving the *pawn*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "f5", "exf5"], say: "White takes the pawn on *f5*." },
    { moves: ["g5"], say: "Pawn to g5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCopycatNf6: Lesson = {
  id: "quiz-copycat-nf6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #65",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Black *copies* White!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Bc5", "Qh5"], say: "Black copies every move. Then White's *queen* comes out." },
    { moves: ["Nf6"], say: "Knight attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizGreedyNxf7: Lesson = {
  id: "quiz-greedy-nxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #66",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Grab the *f7* pawn?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Bc5", "Nxe5", "Qh4"], say: "White takes a pawn. Black's *queen* jumps out." },
    { moves: ["Nxf7"], say: "Knight takes f7 and hits the rook. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKickQueenNf3: Lesson = {
  id: "quiz-kick-queen-nf3",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #67",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Attack the *queen*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Bc5", "d3", "Qh4"], say: "Black's *queen* jumps out early." },
    { moves: ["Nf3"], say: "Knight to f3 attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCopyQh5Nf6: Lesson = {
  id: "quiz-d6-qh5-nf6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #68",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Hit the *queen*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "d6", "Qh5"], say: "White's *queen* comes out to h5." },
    { moves: ["Nf6"], say: "Knight to f6 attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCenterKe7: Lesson = {
  id: "quiz-center-ke7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #69",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["*King* to the rescue?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "d4", "exd4", "Qxd4"], say: "White's *queen* takes back in the centre." },
    { moves: ["Ke7"], say: "King to e7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKgFxe5: Lesson = {
  id: "quiz-kg-fxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #70",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Free *pawn* on e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "f4", "Bc5"], say: "White offers a pawn. Black's *bishop* comes out." },
    { moves: ["fxe5"], say: "Pawn takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQh5G6: Lesson = {
  id: "quiz-qh5-g6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #71",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Stop the *queen*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Qh5"], say: "White's *queen* comes out on move two." },
    { moves: ["g6"], say: "Pawn to g6 attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizRuyNd4Nxe5: Lesson = {
  id: "quiz-ruy-nd4-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #72",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["A free *pawn*?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nd4"], say: "Black's knight jumps to *d4*." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianNxc2: Lesson = {
  id: "quiz-italian-nxc2",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #73",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Grab with *check*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nd4", "Nxe5"], say: "White takes the *e5* pawn." },
    { moves: ["Nxc2+"], say: "Knight takes c2 with check. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQh5Nd4: Lesson = {
  id: "quiz-qh5-nd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #74",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Knight to *d4*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Nc6", "Qh5"], say: "White's *queen* jumps to h5." },
    { moves: ["Nd4"], say: "Knight to d4 attacks c2. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQf3Nc6: Lesson = {
  id: "quiz-bc5-qf3-nc6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #75",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["*Develop* a piece!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Bc5", "Qf3"], say: "Both bishops come out. White's *queen* jumps to f3." },
    { moves: ["Nc6"], say: "Knight to c6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQf3Bg4: Lesson = {
  id: "quiz-d6-qf3-bg4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #76",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Bishop vs *queen*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "d6", "Qf3"], say: "White's *queen* comes out to f3." },
    { moves: ["Bg4"], say: "Bishop to g4 attacks the queen. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScotchNxe4: Lesson = {
  id: "quiz-scotch-nxe4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #77",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Grab the *pawn*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6"], say: "White's knight takes on *c6*." },
    { moves: ["Nxe4"], say: "Our knight grabs e4 instead. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizAlapinDxc3: Lesson = {
  id: "quiz-alapin-dxc3",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #78",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Take *another* pawn!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3"], say: "White gives up a second pawn on *c3*." },
    { moves: ["dxc3"], say: "Pawn takes c3. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizViennaDxe4: Lesson = {
  id: "quiz-vienna-dxe4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #79",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Pawn takes *pawn*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5"], say: "Pawns clash in the *centre*." },
    { moves: ["dxe4"], say: "Pawn takes e4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCaroExd5: Lesson = {
  id: "quiz-caro-exd5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #80",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Pawn takes *d5*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "c6", "Nc3", "d5", "Nf3", "Bg4", "h3", "Bxf3"], say: "Black's bishop takes our *knight*." },
    { moves: ["exd5"], say: "Pawn takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizDanishBxb7: Lesson = {
  id: "quiz-danish-bxb7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #81",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Take *b7* too!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "d4", "exd4", "c3", "dxc3", "Bc4", "cxb2", "Bxb2", "d5", "Bxd5", "Nf6"], say: "We gave two pawns for *fast* pieces." },
    { moves: ["Bxb7"], say: "Bishop grabs b7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizColleBxh7: Lesson = {
  id: "quiz-colle-bxh7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #82",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Bishop takes *h7*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d4", "d5", "e3", "Nf6", "Bd3", "c5", "c3", "Nc6", "f4", "Bg4"], say: "Black's bishop comes to *g4*." },
    { moves: ["Bxh7"], say: "Bishop takes h7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizViennaQxg7: Lesson = {
  id: "quiz-vienna-qxg7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #83",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Grab *g7*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nc3", "Bc5", "Qg4", "Qf6"], say: "Black's queen comes out to *f6*." },
    { moves: ["Qxg7"], say: "Queen grabs g7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizWingAxb4: Lesson = {
  id: "quiz-wing-axb4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #84",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Win the pawn *back*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "c5", "b4", "cxb4", "a3", "d5", "exd5", "Qxd5"], say: "Black's queen takes back on *d5*." },
    { moves: ["axb4"], say: "Pawn takes b4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizEnglundBxg3: Lesson = {
  id: "quiz-englund-bxg3",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #85",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Bishop takes *g3*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d4", "e5", "dxe5", "Nc6", "Nf3", "d6", "exd6", "Bxd6", "g3"], say: "White plays *g3*." },
    { moves: ["Bxg3"], say: "Bishop takes g3. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizAdvCxd4: Lesson = {
  id: "quiz-adv-cxd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #86",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Pawn takes *d4*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "d5", "e5", "d4", "c3", "Nc6", "Nf3", "Bf5", "Bb5", "Qd5"], say: "Black's queen comes to *d5*." },
    { moves: ["cxd4"], say: "Pawn takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPhilidorBxf3: Lesson = {
  id: "quiz-philidor-bxf3",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #87",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Take the *knight*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "d6", "Bc4", "Nc6", "c3", "Bg4", "Qb3"], say: "White's queen comes to *b3*." },
    { moves: ["Bxf3"], say: "Bishop takes the knight. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKgFxe5D5: Lesson = {
  id: "quiz-kg-d5-fxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #88",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Take *e5*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "f4", "d5"], say: "Black strikes back with *d5*." },
    { moves: ["fxe5"], say: "Pawn takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianBg5Nxe4: Lesson = {
  id: "quiz-italian-bg5-nxe4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #89",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Grab *e4*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "O-O", "O-O", "d3", "d6", "Bg5"], say: "White's bishop pins our *knight*." },
    { moves: ["Nxe4"], say: "Knight grabs e4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizTwoKnightsNxh8: Lesson = {
  id: "quiz-twoknights-nxh8",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #90",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Take the *rook*!", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "Nxe4", "Nxf7", "Qh4"], say: "Our knight forks the queen and the *rook*." },
    { moves: ["Nxh8"], say: "Knight takes the rook. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizCenterQxa7: Lesson = {
  id: "quiz-center-qxa7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #91",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab a7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "d4", "Nxd4", "Nxd4", "exd4", "Qxd4", "Nf6", "e5", "Nd5"], say: "Our queen sits in the *centre*." },
    { moves: ["Qxa7"], say: "Queen grabs a7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPhilidorBg4Nxe5: Lesson = {
  id: "quiz-philidor-bg4-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #92",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "d6", "d4", "Bg4"], say: "Black's bishop pins our *knight*." },
    { moves: ["Nxe5"], say: "Knight takes e5 anyway. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizRuyNxe5: Lesson = {
  id: "quiz-ruy-a6-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #93",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6"], say: "Black plays *a6*." },
    { moves: ["Nxe5"], say: "Knight grabs e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianCastleNxe4: Lesson = {
  id: "quiz-italian-d4-nxe4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #94",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab e4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "O-O", "Bc5", "d4"], say: "White castles and pushes *d4*." },
    { moves: ["Nxe4"], say: "Knight grabs e4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianExf4: Lesson = {
  id: "quiz-italian-f4-exf4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #95",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take f4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d4", "Bxd4", "Nxd4", "Nxd4", "f4"], say: "White offers the *f-pawn*." },
    { moves: ["exf4"], say: "Pawn takes f4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizTwoKnightsE5Nxd4: Lesson = {
  id: "quiz-twoknights-e5-nxd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #96",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d4", "exd4", "e5", "d5"], say: "Black strikes back with *d5*." },
    { moves: ["Nxd4"], say: "Knight takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBerlinExd4: Lesson = {
  id: "quiz-berlin-bxc6-exd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #97",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab d4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6"], say: "White takes on *c6*." },
    { moves: ["exd4"], say: "Pawn takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizHungarianBxf7: Lesson = {
  id: "quiz-hungarian-bxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #98",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take f7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Be7", "d4", "exd4"], say: "Black takes our *d-pawn*." },
    { moves: ["Bxf7+"], say: "Bishop sacrifice on f7! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizEvansBxf2: Lesson = {
  id: "quiz-evans-bxf2",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #99",
  hero: "b",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take f2?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4"], say: "White offers the *b-pawn*." },
    { moves: ["Bxf2+"], say: "Bishop sacrifice on f2! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPetrovBc4Nxe5: Lesson = {
  id: "quiz-petrov-bc4-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #100",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nf6", "Bc4", "Nxe4", "Nc3", "Nxc3"], say: "Black's knight jumps to *c3*." },
    { moves: ["Nxe5"], say: "Knight grabs e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQh5Qxf7: Lesson = {
  id: "quiz-qh5-ng5-qxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #101",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* go Qxf7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Bc5", "Qh5", "Qe7", "Nf3", "Nc6", "Ng5", "Nh6"], say: "Queen, bishop and knight all aim at *f7*." },
    { moves: ["Qxf7+"], say: "Queen takes f7 with check! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizBishopsBxd5: Lesson = {
  id: "quiz-bishops-bxd5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #102",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Bc4", "Nf6", "d3", "c6", "Nf3", "d5", "Bb3", "Bd6"], say: "Black builds a big *centre*." },
    { moves: ["Bxd5"], say: "Bishop takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizViennaBxf7: Lesson = {
  id: "quiz-vienna-bc4-bxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #103",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* hit f7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nc6"], say: "Our bishop eyes *f7*." },
    { moves: ["Bxf7+"], say: "Bishop sacrifice on f7! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPhilidorExd6: Lesson = {
  id: "quiz-philidor-bxf3-exd6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #104",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d6?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "d6", "d4", "Bg4", "dxe5", "Bxf3"], say: "Black takes our *knight*." },
    { moves: ["exd6"], say: "Pawn takes d6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizPianissimoBxf7: Lesson = {
  id: "quiz-pianissimo-bxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #105",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* go Bxf7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "O-O", "d6"], say: "Both sides develop *calmly*." },
    { moves: ["Bxf7+"], say: "Bishop sacrifice on f7! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizEvansNxe5: Lesson = {
  id: "quiz-evans-ba5-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #106",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5"], say: "We gave a pawn for *fast attack*." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizItalianH6Bxh6: Lesson = {
  id: "quiz-italian-h6-bxh6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #107",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take h6?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "h6", "O-O", "Nf6", "d4", "exd4"], say: "Black played the slow *h6*." },
    { moves: ["Bxh6"], say: "Bishop sacrifice on h6! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizGiuocoNa4Bxf7: Lesson = {
  id: "quiz-giuoco-na4-bxf7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #109",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* hit f7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Nc3", "Bc5", "d3", "d6", "Na4", "Bb6"], say: "Our knight chases the *bishop*." },
    { moves: ["Bxf7+"], say: "Bishop sacrifice on f7! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizTwoKnightsNxh7: Lesson = {
  id: "quiz-twoknights-na5-nxh7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #108",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab h7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5"], say: "Our knight jumped to *g5*. Black hits our bishop." },
    { moves: ["Nxh7"], say: "Knight takes h7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizGiuocoC3Nxe5: Lesson = {
  id: "quiz-giuoco-c3-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #110",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6"], say: "A calm *Italian* game." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQgdNxd5: Lesson = {
  id: "quiz-qgd-bg5-nxd5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #111",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab d5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7"], say: "Our bishop *pins* the knight." },
    { moves: ["Nxd5"], say: "Knight takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizKingsGambitNxg5: Lesson = {
  id: "quiz-kingsgambit-g5-nxg5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #112",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take g5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5"], say: "The *King's Gambit*! Black pushes g5." },
    { moves: ["Nxg5"], say: "Knight takes g5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScotchQxd4: Lesson = {
  id: "quiz-scotch-nc6-qxd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #113",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4"], say: "The *Scotch* game. Black takes on d4." },
    { moves: ["Qxd4"], say: "Queen takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizFrenchNxd5: Lesson = {
  id: "quiz-french-nc3-nxd5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #114",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab d5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6"], say: "The *French* defense." },
    { moves: ["Nxd5"], say: "Knight takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizQgaBxe6: Lesson = {
  id: "quiz-qga-e6-bxe6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #115",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take e6?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d4", "d5", "c4", "dxc4", "e3", "Nf6", "Bxc4", "e6"], say: "We won our *pawn* back." },
    { moves: ["Bxe6"], say: "Bishop takes e6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizViennaNxd5: Lesson = {
  id: "quiz-vienna-gambit-nxd5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #116",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4"], say: "The *Vienna Gambit*. Black jumps to e4." },
    { moves: ["Nxd5"], say: "Knight takes d5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScotchQxd7: Lesson = {
  id: "quiz-scotch-bxc6-qxd7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #117",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6"], say: "We traded knights in the *Scotch*." },
    { moves: ["Qxd7+"], say: "Queen takes d7, check! *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizAlapinQxd4: Lesson = {
  id: "quiz-alapin-nc6-qxd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #118",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab d4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3", "Nc6"], say: "The *Sicilian*. Black took on d4." },
    { moves: ["Qxd4"], say: "Queen takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizSicilianNxe6: Lesson = {
  id: "quiz-sicilian-nc6-nxe6",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #119",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* hit e6?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "c5", "Nf3", "e6", "d4", "cxd4", "Nxd4", "Nc6"], say: "The *Sicilian*. Our knight sits on d4." },
    { moves: ["Nxe6"], say: "Knight takes e6. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizLondonBxc7: Lesson = {
  id: "quiz-london-nf6-bxc7",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #120",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* grab c7?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["d4", "d5", "Bf4", "Nf6"], say: "The *London* system." },
    { moves: ["Bxc7"], say: "Bishop takes c7. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizSteinitzNxe5: Lesson = {
  id: "quiz-steinitz-nf6-nxe5",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #121",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take e5?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "d6", "d4", "Bd7", "Nc3", "Nf6"], say: "A solid *Spanish* game." },
    { moves: ["Nxe5"], say: "Knight takes e5. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const quizScotchGambitNxd4: Lesson = {
  id: "quiz-scotch-gambit-nxd4",
  kind: "quiz",
  answer: "blunder",
  band: "0-300",
  title: "Brilliant or Blunder #122",
  hero: "w",
  startFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  hook: ["Would *you* take d4?", "*Brilliant* or *blunder*?"],
  steps: [
    { moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Bc5"], say: "The *Scotch Gambit*." },
    { moves: ["Nxd4"], say: "Knight takes d4. *Brilliant*... or *blunder*?" },
  ],
  takeaways: [],
};

export const QUIZZES: Lesson[] = [
  quizScholarsNf6,
  quizNoahsArkQxd4,
  quizRetiQd8,
  quizEnglundBc3,
  quizLegalNxe5,
  quizElephantNxd5,
  quizFriedLiverNxf7,
  quizBlackburneNxf7,
  quizLaskerUnderpromotion,
  quizFoolsG4,
  quizSiberianNd4,
  quizPetrovNf6,
  quizMagnusBxf7,
  quizFishingHxg4,
  quizTraxlerBxf2,
  quizStaffordBg5,
  quizHalosarNb5,
  quizLaskerBxb4,
  quizKieningerAxb4,
  quizCaroSmotheredNgf6,
  quizQgaCxb5,
  quizFromNc3,
  quizDamianoNxe5,
  quizStauntonRh6,
  quizFrenchNxd4,
  quizTarraschQd7,
  quizPhilidorDxe5,
  quizViennaNf6,
  quizOwenF5,
  quizKotovNxf7,
  quizTwoKnightsH6,
  quizLondonQxb2,
  quizDutchGxh4,
  quizBerlinNxb5,
  quizFrenchBxh7,
  quizItalianNxe5,
  quizFrenchAdvNxd4,
  quizDragonNxe4,
  quizItalianWhiteNxe5,
  quizScandiQxd4,
  quizRuyBirdNxe5,
  quizPhilidorNg5,
  quizQgNc6,
  quizScholarQb3,
  quizJeromeBxf7,
  quizPhilidorNxe5,
  quizBishopsG6,
  quizVeresovNxd5,
  quizRuyNxe5Qd4,
  quizEarlyQueenQxe5,
  quizCaroQxd4,
  quizQe7Nxe5,
  quizItalianNg5Hang,
  quizFourKnightsNxe5,
  quizFredG5,
  quizBudapestNe3,
  quizQh5Ke7,
  quizBudapestE4,
  quizQxf7NoBishop,
  quizG5F6,
  quizScandiKe2,
  quizQf3Nd4,
  quizF5G5,
  quizCopycatNf6,
  quizGreedyNxf7,
  quizKickQueenNf3,
  quizCopyQh5Nf6,
  quizCenterKe7,
  quizKgFxe5,
  quizQh5G6,
  quizRuyNd4Nxe5,
  quizItalianNxc2,
  quizQh5Nd4,
  quizQf3Nc6,
  quizQf3Bg4,
  quizScotchNxe4,
  quizAlapinDxc3,
  quizViennaDxe4,
  quizCaroExd5,
  quizDanishBxb7,
  quizColleBxh7,
  quizViennaQxg7,
  quizWingAxb4,
  quizEnglundBxg3,
  quizAdvCxd4,
  quizPhilidorBxf3,
  quizKgFxe5D5,
  quizItalianBg5Nxe4,
  quizTwoKnightsNxh8,
  quizCenterQxa7,
  quizPhilidorBg4Nxe5,
  quizRuyNxe5,
  quizItalianCastleNxe4,
  quizItalianExf4,
  quizTwoKnightsE5Nxd4,
  quizBerlinExd4,
  quizHungarianBxf7,
  quizEvansBxf2,
  quizPetrovBc4Nxe5,
  quizQh5Qxf7,
  quizBishopsBxd5,
  quizViennaBxf7,
  quizPhilidorExd6,
  quizPianissimoBxf7,
  quizEvansNxe5,
  quizItalianH6Bxh6,
  quizTwoKnightsNxh7,
  quizGiuocoNa4Bxf7,
  quizGiuocoC3Nxe5,
  quizQgdNxd5,
  quizKingsGambitNxg5,
  quizScotchQxd4,
  quizFrenchNxd5,
  quizQgaBxe6,
  quizViennaNxd5,
  quizScotchQxd7,
  quizAlapinQxd4,
  quizSicilianNxe6,
  quizLondonBxc7,
  quizSteinitzNxe5,
  quizScotchGambitNxd4,
];
