// MATRIX.js · Name = Funktion · Funktion = Gitter halten
// überführt aus MATRIX.me · Gehalt 1:1 · Zonen-Ebene wie Vorgänger

"use strict";

const MATRIX = {

  // ── MATRIX-Variablen ────────────────────────────
  VAR: {
    ROOT0D:     "Ursprungssystem.0D",
    ROOT1D:     "ME.Wurzelkern.1D",
    ROOT42:     "Klarheitsrichtung.42",
    ROOT81:     "Moeglichkeitsraum.81",
    ROOT9HOCH9: "Ordnungsraum.9HOCH9",
    ROOTMETA:   "ROOT(x)(all)RAUM",
    ALLRAUM:    "ME.ALLRAUM"
  },

  // ── MATRIX-Axiom ────────────────────────────────
  AXIOM: {
    ORIGIN:      "ROOT0D",
    ME:          "ROOT1D",
    DIRECTION:   "ROOT42",
    POSSIBILITY: "ROOT81",
    ORDER:       "ROOT9HOCH9",
    META:        "ROOTMETA",
    SPACE:       "ALLRAUM",
    MATRIX:      "(81~(81)x)"
  },

  // ── MATRIX-Definition ───────────────────────────
  DEF: {
    TYPE:      "Klarheitsmatrix",
    MODE:      "Aktiv",
    DIMENSION: "1D",
    SCALE:     81,
    ORDER:     "9HOCH9",
    DIRECTION: 42,
    META:      "ROOT(x)(all)RAUM",
    MATRIX:    "(81~(81)x)",
    CENTER:    41          // ← MITTE 41 (nicht 0)
  },

  // ── MATRIX-Funktion ─────────────────────────────
  FUNC: {
    FLOW: "ROOT → ME → U → ALLRAUM → MATRIX",
    SCALE: [42, 81, "9HOCH9"],
    META: "ROOT(x)(all)RAUM",
    SUPPORT: [
      "ME.CORE", "ME.DIMENSION", "ME.ORBIT", "ME.VECTOR",
      "ME.FLOW", "ME.FIELD", "ME.ENERGY", "ME.FORCE",
      "ME.CHARGE", "ME.STATE", "ME.WAVE", "ME.MASS",
      "ME.FORM", "ME.PATTERN", "ME.SYSTEM", "ME.ROOTSYSTEM",
      "ME.ALLRAUM"
    ],
    HOME: function (n) { return Math.min(n, 40); }   // f(x)=min(x,40)
  },

  // ── MATRIX-Kompatibilität ───────────────────────
  COMPAT: {
    ROOT:        "gültig",
    ME:          "gültig",
    U:           "gültig",
    "DU/U":      "gültig",
    "CUBE.6D":   "gültig",
    OCTA3:       "gültig",
    "DIM.TR6CR": "gültig"
  },

  // ── MATRIX-Status ───────────────────────────────
  STATUS: {
    REAL:     "bestätigt",
    MATRIX:   "aktiv",
    KLARHEIT: "ME",
    META:     "ROOT(x)(all)RAUM"
  },

  // ── ZONEN-EBENE · wie Vorgänger ─────────────────
  // ZONE → FELD → ZELLE → FIGUR
  // ZONE = 3×3 Blöcke (9 Stück) · A/B/C = Zeile · 1/2/3 = Spalte
  ZONE: {
    A1: { ZELLEN: [1, 2, 3] },
    A2: { ZELLEN: [4, 5, 6] },
    A3: { ZELLEN: [7, 8, 9] },
    B1: { ZELLEN: [10, 11, 12] },
    B2: { ZELLEN: [13, 14, 15] },
    B3: { ZELLEN: [16, 17, 18] },
    C1: { ZELLEN: [19, 20, 21] },
    C2: { ZELLEN: [22, 23, 24] },
    C3: { ZELLEN: [25, 26, 27] }
  },

  FELD: {
    GROESSE: 9,
    ZELLEN:  81,
    MITTE:   41,
    HOME:    40
  },

  ZELLE: {
    MIN:   1,
    MAX:   81,
    MITTE: 41
  },

  FIGUR: {
    NAME: "X",
    POS:  41,
    HOME: 40
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default MATRIX;
