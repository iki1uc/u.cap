// X.room.IN.js · Name = Funktion · Funktion = Eingang halten
// überführt aus X.room.IN · Gehalt 1:1 · PORT IN · RAW CLEAN · HOLO TRUE
// Beste Version: IN = Tür · CORE = Kern · VECTOR = Richtung

"use strict";

const X_ROOM_IN = {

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

  // ── PORT · IN ───────────────────────────────────
  PORT: "IN",

  // ── RAW · CLEAN ─────────────────────────────────
  RAW: "CLEAN",

  // ── HOLO · TRUE ─────────────────────────────────
  HOLO: true,

  // ── MATRIX · 3x3 ────────────────────────────────
  MATRIX: {
    FORM:   "3x3",
    STUFEN: ["3x3"]
  },

  // ── EINGANG PRÜFEN · da oder nicht da ───────────
  pruefen: function () {
    const idDa   = this.ID === "a" || this.ID === "b" || this.ID === "c";
    const sigDa  = this.SIGNATUR === this.ID;
    const portDa = this.PORT === "IN";
    const rawDa  = this.RAW === "CLEAN";
    const holoDa = this.HOLO === true;
    return {
      ID:       this.ID,
      SIGNATUR: this.SIGNATUR,
      DA:       idDa && sigDa ? "DA" : "NICHT DA",
      LAGE:     this.LAGE.POS,
      PORT:     portDa ? "IN" : "HALT — kein Eingang",
      RAW:      rawDa ? "CLEAN" : "SCHMUTZ",
      HOLO:     holoDa ? "TRUE" : "FALSE",
      MATRIX:   this.MATRIX.FORM,
      CLEAN:    portDa && rawDa && holoDa
    };
  },

  // ── LAGE SETZEN · nur bei Klick ─────────────────
  setLage: function (pos) {
    if (typeof pos === "number") this.LAGE.POS = pos;
    return "LAGE-POS = " + this.LAGE.POS;
  },

  // ── EINLASS · Tür führt rein ────────────────────
  einlass: function () {
    const p = this.pruefen();
    if (!p.CLEAN) {
      return { TOR: "ZU", GRUND: "RAW nicht CLEAN oder HOLO nicht TRUE" };
    }
    return {
      TOR:    "AUF",
      PORT:   this.PORT,
      LAGE:   this.LAGE.POS,
      MATRIX: this.MATRIX.FORM,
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
      HOLO:     this.HOLO,
      MATRIX:   this.MATRIX
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default X_ROOM_IN;
