// X.room.CORE.js · Name = Funktion · Funktion = Raum halten
// überführt aus X.room.CORE · Gehalt 1:1 · verbindet NC + VECTOR
// Beste Version: Raum = Hülle · NC = Kern · VECTOR = Richtung

"use strict";

const X_ROOM_CORE = {

  // ── ID · SIGNATUR ───────────────────────────────
  ID:       "a",                    // Buchstabe: a / b / c
  SIGNATUR: "a",                    // NC-Zeichen

  // ── FUNKTION ────────────────────────────────────
  FUNKTION: "NAVIGATION",

  // ── ACHSEN · ORBIT · EVO ────────────────────────
  ACHSEN: ["6e", "x", "y", "t", "h", "b"],
  ORBIT:  ["q", "u", "i", "o"],
  EVO:    ["QI", "IQQ", "upg", "upd", "rev"],

  // ── MATRIX ──────────────────────────────────────
  MATRIX: {
    FORM:    "3x3",
    VERBUND: "3x3 → 9x9",
    STUFEN:  ["3x3", "9x9"]
  },

  // ── LAGE · wird zur Laufzeit gesetzt ────────────
  LAGE: {
    X: 0, Y: 0, T: 0, H: 0, B: 0,
    ORBIT: "q",
    EVO:   "QI"
  },

  // ── RAUM PRÜFEN · da oder nicht da ──────────────
  pruefen: function () {
    const idDa  = this.ID === "a" || this.ID === "b" || this.ID === "c";
    const sigDa = this.SIGNATUR === this.ID;
    const orbDa = this.ORBIT.indexOf(this.LAGE.ORBIT) >= 0;
    const evoDa = this.EVO.indexOf(this.LAGE.EVO) >= 0;
    return {
      ID:       this.ID,
      SIGNATUR: this.SIGNATUR,
      DA:       idDa && sigDa ? "DA" : "NICHT DA",
      FUNKTION: this.FUNKTION,
      ACHSEN:   this.ACHSEN.length,
      ORBIT:    orbDa ? "gültig" : "ungültig",
      EVO:      evoDa ? "gültig" : "ungültig",
      MATRIX:   this.MATRIX.VERBUND,
      CLEAN:    true
    };
  },

  // ── LAGE SETZEN · nur bei Klick ─────────────────
  setLage: function (x, y, t, h, b, orbit, evo) {
    if (typeof x === "number") this.LAGE.X = x;
    if (typeof y === "number") this.LAGE.Y = y;
    if (typeof t === "number") this.LAGE.T = t;
    if (typeof h === "number") this.LAGE.H = h;
    if (typeof b === "number") this.LAGE.B = b;
    if (this.ORBIT.indexOf(orbit) >= 0) this.LAGE.ORBIT = orbit;
    if (this.EVO.indexOf(evo) >= 0)     this.LAGE.EVO = evo;
    return "LAGE gesetzt.";
  },

  // ── NAVIGATION · Raum führt ─────────────────────
  navigiere: function (richtung) {
    const achse = { W: "y", A: "x", S: "y", D: "x" }[richtung];
    if (!achse) return "HALT — keine Achse.";
    if (richtung === "W" || richtung === "D") this.LAGE[achse] += 1;
    else                                      this.LAGE[achse] -= 1;
    return { RICHTUNG: richtung, ACHSE: achse, LAGE: this.LAGE };
  },

  // ── RAUM-DATA EXPORT · nur bei Klick ────────────
  raumData: function () {
    return {
      ID:       this.ID,
      SIGNATUR: this.SIGNATUR,
      FUNKTION: this.FUNKTION,
      ACHSEN:   this.ACHSEN,
      ORBIT:    this.ORBIT,
      EVO:      this.EVO,
      MATRIX:   this.MATRIX,
      LAGE:     this.LAGE
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default X_ROOM_CORE;
