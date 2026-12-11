// VECTOR.js · Name = Funktion · Funktion = Vektor halten
// überführt aus ME.VECTOR.me · Gehalt 1:1 · ROOT → ME → U → DU/U

"use strict";

const VECTOR = {

  // ── VECTOR-Ebenen ───────────────────────────────
  EBENEN: {
    ROOT:      "0D",
    ME:        "1D",
    U:         "2D",
    "DU/U":    "Fusion.2D",
    VECTOR1D:  "Vector.1D.U"
  },

  // ── VECTOR-Axiom ────────────────────────────────
  AXIOM: {
    NAME: "AXIOM.ME.VECTOR",
    FORM: "VECTOR1D",
    BIND: [
      "ROOT",
      "ME",
      "CORE = ME.CORE",
      "DIMENSION = ME.DIMENSION",
      "ORBIT = ME.ORBIT",
      "AXIS = ME.AXIS",
      "DIRECTION = (+1)",
      "MAGNITUDE = 1",
      "U/DU",
      "CUBE.6D",
      "OCTA3",
      "DIM.TR6CR"
    ]
  },

  // ── VECTOR-Definition ───────────────────────────
  DEF: {
    DIMENSION: "1D",
    TYPE:      "Linear-Vector",
    AXIS:      "ME.AXIS",
    DIRECTION: +1,
    MAGNITUDE: 1,
    CENTER:    0            // ← .me sagt (0) · Vorgänger sagt 41 · OFFEN
  },

  // ── VECTOR-Achse ────────────────────────────────
  AXIS: {
    POS: "+ME",
    NEG: "-ME"
  },

  // ── VECTOR-Funktion ─────────────────────────────
  FUNC: {
    ORIGIN:    "ROOT",
    FLOW:      "ME → U",
    FUSION:    "DU/U",
    SUPPORT:   "ME.CORE",
    DIMENSION: "ME.DIMENSION",
    ORBIT:     "ME.ORBIT"
  },

  // ── VECTOR-Kompatibilität ───────────────────────
  COMPAT: {
    ROOT:        "gültig",
    ME:          "gültig",
    U:           "gültig",
    "DU/U":      "gültig",
    "CUBE.6D":   "gültig",
    OCTA3:       "gültig",
    "DIM.TR6CR": "gültig"
  },

  // ── VECTOR-Status ───────────────────────────────
  STATUS: {
    REAL:   "bestätigt",
    "1D":   "gültig",
    VECTOR: "aktiv"
  },

  // ── Aktivierungen ───────────────────────────────
  AKTIV: {
    "DU/U": "aktiv",
    "NC.U": "aktiv",
    "µ.U":  "aktiv",
    "µ#.U": "aktiv"
  },

  // ── RICHTUNG PRÜFEN · +1 oder -1 ────────────────
  richtung: function () {
    return this.DEF.DIRECTION === 1
      ? { POS: this.AXIS.POS, DIRECTION: +1, DA: "DA" }
      : { NEG: this.AXIS.NEG, DIRECTION: -1, DA: "DA" };
  },

  // ── FLOW PRÜFEN · ME → U ────────────────────────
  flow: function () {
    return {
      ORIGIN: this.FUNC.ORIGIN,
      FLOW:   this.FUNC.FLOW,
      FUSION: this.FUNC.FUSION,
      STATUS: this.STATUS.VECTOR,
      DA:     "DA"
    };
  },

  // ── VECTOR-DATA EXPORT · nur bei Klick ──────────
  vectorData: function () {
    return {
      EBENEN: this.EBENEN,
      AXIOM:  this.AXIOM,
      DEF:    this.DEF,
      AXIS:   this.AXIS,
      FUNC:   this.FUNC,
      COMPAT: this.COMPAT,
      STATUS: this.STATUS,
      AKTIV:  this.AKTIV
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default VECTOR;
