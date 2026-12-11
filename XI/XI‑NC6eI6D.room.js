// XI-NC6eI6D.room.js · Name = Funktion · Funktion = neun NC-Träger halten + Name tragen
// überführt aus XI-NC6eI6D.room · Gehalt 1:1 · RAW: XI-I · neun Träger N10..N90
// Name: NC6 · e(EVO) · I6(N60/H6) · D(N10) · H= n · B=2n · T=3n · ID=10n · M30 = offen

"use strict";

const XI_NC6E_I6D_ROOM = {

  // ── NAME · Signatur im Dateinamen (nicht erfunden) ──
  NAME: {
    VOLL:  "XI-NC6eI6D",
    NC:    "NC6",          // NC-Schicht 6 (3 x 2 = HBTQDF)
    EVO:   "e",            // EVO aus NC.js
    TRAEGER_A: "D",        // N10 · NC D · Anfang
    TRAEGER_B: "I6",       // N60 · NC X · Achse H6
    WEG:   "D -> I6"       // 1 -> 6
  },

  // ── RAW · XI-I (eine Quelle, unverändert) ───────
  RAW: "XI-I",

  // ── NEUN TRÄGER · N10 .. N90 ────────────────────
  TRAEGER: [
    { N: "N10", NC: "D", ACHSE: "H1", H: 1, B: 2,  T: 3,  ID: 10, RAW: "XI-I" },
    { N: "N20", NC: "N", ACHSE: "H2", H: 2, B: 4,  T: 6,  ID: 20, RAW: "XI-I" },
    { N: "N30", NC: "B", ACHSE: "H3", H: 3, B: 6,  T: 9,  ID: 30, RAW: "XI-I" },
    { N: "N40", NC: "K", ACHSE: "H4", H: 4, B: 8,  T: 12, ID: 40, RAW: "XI-I" },
    { N: "N50", NC: "I", ACHSE: "H5", H: 5, B: 10, T: 15, ID: 50, RAW: "XI-I" },
    { N: "N60", NC: "X", ACHSE: "H6", H: 6, B: 12, T: 18, ID: 60, RAW: "XI-I" },
    { N: "N70", NC: "M", ACHSE: "H7", H: 7, B: 14, T: 21, ID: 70, RAW: "XI-I" },
    { N: "N80", NC: "S", ACHSE: "H8", H: 8, B: 16, T: 24, ID: 80, RAW: "XI-I" },
    { N: "N90", NC: "U", ACHSE: "H9", H: 9, B: 18, T: 27, ID: 90, RAW: "XI-I" }
  ],

  // ── M30 · Marker (unbestimmt, NICHT gedeutet) ───
  M30: {
    WERT: "M30",
    DEUTUNG: "OFFEN"   // 1 = Marker · 2 = N30-Variante · 3 = MITTE
  },

  // ── REGEL PRÜFEN · B=2H · T=3H · ID=10H ─────────
  regel: function () {
    return this.TRAEGER.every(function (t) {
      const n = t.H;
      return t.B === 2 * n && t.T === 3 * n && t.ID === 10 * n;
    });
  },

  // ── NAME PRÜFEN · Name = Funktion? ──────────────
  namePruefen: function () {
    const a = this.TRAEGER.find(function (t) { return t.NC === "D"; });
    const b = this.TRAEGER.find(function (t) { return t.ACHSE === "H6"; });
    return {
      NC:      this.NAME.NC,
      WEG:     this.NAME.WEG,
      A_DA:    a ? a.N + " · NC " + a.NC : "NICHT DA",
      B_DA:    b ? b.N + " · NC " + b.NC + " · " + b.ACHSE : "NICHT DA",
      STIMMT:  !!a && !!b && b.NC === "X"
    };
  },

  // ── TRÄGER PRÜFEN · da oder nicht da ────────────
  pruefen: function () {
    const alleDa = this.TRAEGER.every(function (t) {
      return t.N && t.NC && t.ACHSE && t.RAW === "XI-I";
    });
    return {
      ANZAHL:  this.TRAEGER.length,
      RAW:     this.RAW,
      DA:      alleDa ? "DA" : "NICHT DA",
      REGEL:   this.regel() ? "B=2H · T=3H · ID=10H" : "HALT — Regel gebrochen",
      NAME:    this.namePruefen().STIMMT ? "STIMMT" : "HALT — Name stimmt nicht",
      M30:     this.M30.DEUTUNG,
      CLEAN:   alleDa && this.regel() && this.namePruefen().STIMMT
    };
  },

  // ── TRÄGER NACH ID / NC / ACHSE · nur bei Klick ─
  nachID: function (id) {
    return this.TRAEGER.find(function (t) { return t.ID === id; }) || null;
  },
  nachNC: function (zeichen) {
    return this.TRAEGER.find(function (t) { return t.NC === zeichen; }) || null;
  },
  nachAchse: function (achse) {
    return this.TRAEGER.find(function (t) { return t.ACHSE === achse; }) || null;
  },

  // ── M30 SETZEN · nur wenn du sagst ──────────────
  setM30: function (deutung) {
    this.M30.DEUTUNG = deutung;
    return "M30 = " + deutung;
  },

  // ── RAUM-DATA EXPORT · nur bei Klick ────────────
  raumData: function () {
    return {
      NAME:    this.NAME,
      RAW:     this.RAW,
      TRAEGER: this.TRAEGER,
      M30:     this.M30
    };
  }

};

// nur bei Klick rechnen · kein Loop · kein Polling · kein Worker
export default XI_NC6E_I6D_ROOM;
