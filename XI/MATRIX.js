// MATRIX.js · Name = Funktion · Funktion = Gitter halten
// überführt aus MATRIX.me · Gehalt unverändert

"use strict";

const MATRIX = {
  STATE: "ACTIVE",
  MODE: "RAW",
  EVO: "12X",

  RAUM: {
    RaumB: "Breite",
    RaumH: "Horizont",
    RaumT: "Tiefe"
  },

  ARG_SYSTEM: {
    xARG: "argumenteria",
    WIKI: "kompatibel",
    ANSI: "klopedia",
    NORM: "wissenschaftsbände"
  },

  MULTI_ALL: {
    "3all": "RaumB × RaumH × RaumT",
    "4all": "3all + ARG.SYSTEM",
    "8all": "4all × 2",
    "12all": "8all + EVO.12X"
  },

  GITTER_SYSTEM: {
    SINN7: "GHOST.me",
    RAUMsinn: "ZEROCORE/ZEROULTRA/ULTRAZERO",
    AU: "Ultra-Awareness",
    RA: "Raum-Analyse"
  },

  WERTIGKEIT: {
    VALUE: "AUTO-CALC",
    MODE: "pcta³",
    SCORE: ">=91%"
  }
};

// nur bei Klick rechnen · kein Loop · kein Polling
export default MATRIX;
