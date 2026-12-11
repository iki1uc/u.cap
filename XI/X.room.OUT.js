// X.room.OUT.js · Name = Funktion · Funktion = Ausgang halten
// überführt aus X.room.OUT · Gehalt 1:1 · PORT OUT · RAW HOLO · OUTPUT HOLOGRAMM
// Beste Version: IN = Tür rein · OUT = Tür raus · CORE = Kern · VECTOR = Richtung

"use strict";

const X_ROOM_OUT = {

  // ── ID · SIGNATUR ───────────────────────────────
  ID:       "a",                    // Buchstabe: a / b / c
  SIGNATUR: "a",                    // NC-Zeichen

  // ── LAGE · LAGE-POS ─────────────────────────────
  LAGE: {
    POS: 0,                         // LAGE-POS (Zahl)
    X:   0,
    Y:   0,
    T:   0,
    H:   0,
    B:   0
  },

  // ── PORT · OUT ──────────────────────────────────
  PORT: "OUT",

  // ── RAW · HOLO ──────────────────────────────────
  RAW: "HOLO",

  // ── OUTPUT · HOLOGRAMM ──────────────────────────
  OUTPUT: "HOLOGRAMM",

  // ── MATRIX · 9x9 ────────────────────────────────
  MATRIX: {
    FORM:   "9x9",
    STUFEN: ["3x3", "9x9"],
    ZELLEN: 81
  },

  // ── AUSGANG PRÜFEN · da oder nicht da ───────────
  pruefen: function () {
    const idDa     = this.ID === "a" || this.ID === "b" || this.ID === "c";
    const sigDa    = this.SIGNATUR === this.ID;
    const portDa   = this.PORT === "OUT";
    const rawDa    = this.RAW === "HOLO";
    const outDa    = this.OUTPUT === "HOLOGRAMM";
    return {
      ID:       this.ID,
      SIGNATUR: this.SIGNATUR,
      DA:       idDa && sigDa ? "DA" : "NICHT DA",
      LAGE:     this.LAGE.POS,
      PORT:     portDa ? "OUT" : "HALT — kein Ausgang",
      RAW:      rawDa ? "HOLO" : "NICHT HOLO",
      OUTPUT:   outDa ? "HOLOGRAMM" : "KEIN HOLOGRAMM",
      MATRIX:   this.MATRIX.FORM,
      CLEAN:    portDa && rawDa && outDa
    };
  },

  // ── LAGE SETZEN · nur bei Klick ─────────────────
  setLage: function (pos) {
    if (typeof pos === "number") this.LAGE.POS = pos;
    return "LAGE-POS = " + this.LAGE.POS;
  },

  // ── AUSGABE · Ausgang führt raus ────────────────
  ausgabe: function () {
    const p = this.pruefen();
    if (!p.CLEAN) {
      return { TOR: "ZU", GRUND: "RAW nicht HOLO oder OUTPUT nicht HOLOGRAMM" };
    }
    return {
      TOR:    "AUF",
      PORT:   this.PORT,
      LAGE:   this.LAGE.POS,
      RAW:    this.RAW,
      OUTPUT: this.OUTPUT,
      MATRIX: this.MATRIX.FORM,
      ZELLEN: this.MATRIX.ZELLEN,
      DA:     "DA"
    };
  },

  // ── RAUM-DATA EXPORT · nur bei Klick ────────────
  raumData: function () {
    return {
      ID:       this.ID,
      SIGNATUR: this.SIGNATUR,
      LAGE:     this.LAGE,
      PORT:     this.PORT,
      RAW:      this.RAW,
      OUTPUT:   this.OUTPUT,
      MATRIX:   this.MATRIX
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default X_ROOM_OUT;
