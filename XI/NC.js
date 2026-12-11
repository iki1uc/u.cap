// NC.js · Name = Funktion · Funktion = Lage halten
// überführt aus NC.math · Gehalt 1:1 · NAVI-DATA · HOLO

"use strict";

const NC = {

  // ── SIGNATUR ────────────────────────────────────
  SIGNATUR: "a",                    // Buchstabe: a / b / c

  // ── ACHSEN ──────────────────────────────────────
  ACHSEN: ["6e", "x", "y", "t", "h", "b"],

  // ── ORBIT ───────────────────────────────────────
  ORBIT: ["q", "u", "i", "o"],

  // ── EVO ─────────────────────────────────────────
  EVO: ["QI", "IQQ", "upg", "upd", "rev"],

  // ── MATRIX ──────────────────────────────────────
  MATRIX: {
    FORM:      "3x3",
    BAND:      "minimal",
    CODIERUNG: "9x9-kompatibel",
    VERBUND:   "3x3 → 9x9 → 81x81"
  },

  // ── LAGE ────────────────────────────────────────
  LAGE: {
    X: 0,
    Y: 0,
    T: 0,
    H: 0,
    B: 0,
    ORBIT: "q",                     // q | u | i | o
    EVO:   "QI"                     // QI | IQQ | upg | upd | rev
  },

  // ── OUTPUT ──────────────────────────────────────
  OUTPUT: {
    MODE:  "HOLO",
    TYPE:  "NAVI-DATA",
    CLEAN: true
  },

  // ── LAGE SETZEN · nur bei Klick ─────────────────
  setLage: function (x, y, t, h, b, orbit, evo) {
    if (this.LAGE === undefined) return "HALT — keine Lage.";
    if (typeof x === "number") this.LAGE.X = x;
    if (typeof y === "number") this.LAGE.Y = y;
    if (typeof t === "number") this.LAGE.T = t;
    if (typeof h === "number") this.LAGE.H = h;
    if (typeof b === "number") this.LAGE.B = b;
    if (this.ORBIT.indexOf(orbit) >= 0) this.LAGE.ORBIT = orbit;
    if (this.EVO.indexOf(evo) >= 0)     this.LAGE.EVO = evo;
    return "LAGE gesetzt.";
  },

  // ── SIGNATUR PRÜFEN · da oder nicht da ──────────
  pruefen: function () {
    const sig = this.SIGNATUR;
    const da  = sig === "a" || sig === "b" || sig === "c";
    return {
      SIGNATUR: sig,
      DA:       da ? "DA" : "NICHT DA",
      ACHSEN:   this.ACHSEN.length,
      ORBIT:    this.ORBIT.indexOf(this.LAGE.ORBIT) >= 0 ? "gültig" : "ungültig",
      EVO:      this.EVO.indexOf(this.LAGE.EVO) >= 0     ? "gültig" : "ungültig",
      OUTPUT:   this.OUTPUT.MODE + " · " + this.OUTPUT.TYPE,
      CLEAN:    this.OUTPUT.CLEAN
    };
  },

  // ── NAVI-DATA EXPORT · nur bei Klick ────────────
  naviData: function () {
    return {
      SIGNATUR: this.SIGNATUR,
      ACHSEN:   this.ACHSEN,
      ORBIT:    this.ORBIT,
      EVO:      this.EVO,
      MATRIX:   this.MATRIX,
      LAGE:     this.LAGE,
      OUTPUT:   this.OUTPUT
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default NC;
