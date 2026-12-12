/* VECTOR/GEOUniverse.js · GEOUniverse v2 · tragbar · realm + unrealem
   ALT bleibt erhalten: GEOUniverse(f) gibt weiter den UNIVERSE-Text zurück.
   NEU: realm(f) teilt ein, unrealem(f) markiert Ungedecktes.
   Kein Loop · kein Polling · rechnen nur bei Aufruf. */

(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR_GEOUNIVERSE = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var SPIN = ["●","○","∙","•","◦"];
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Kern: ALT bleibt exakt erhalten ---
  function GEOUniverse(f) {
    var p = SPIN[f % SPIN.length];
    return "\nGEO‑UNIVERSE\n" +
      p + " " + p + " " + p + " " + p + "\n\n" +
      "ME = ROOT\n" +
      "QI = " + p + "\n" +
      "IQQ = " + p + p + "\n" +
      "6D = aktiv\n" +
      "TRANSCORE = stabil\n\n" +
      "DIMENSION:\n" +
      "4D → 5D → 6D → ∞D\n\n" +
      "STATE:\nSYNC OK\n";
  }

  // --- NEU: realm = welche Schicht deckt f? (geprüft, nicht behauptet) ---
  var REALM = [
    { name: "GEO3D",  max: 3,  deckt: true  },
    { name: "GEO4D",  max: 4,  deckt: true  },
    { name: "GEO5D",  max: 5,  deckt: true  },
    { name: "6D",     max: 6,  deckt: false }, // 6D: kein Kern vorhanden
    { name: "∞D",     max: Infinity, deckt: false }
  ];

  function realm(f) {
    var n = Math.abs(Math.floor(f)) % 7;      // 0..6 → Schicht
    var treffer = REALM[Math.min(n, REALM.length - 1)];
    return {
      f: f,
      realm: treffer.name,
      gedeckt: treffer.deckt,                 // ehrlich: 6D/∞D sind NICHT gedeckt
      status: treffer.deckt ? "REAL" : "UNREAL"
    };
  }

  // --- NEU: unrealem = alles, was die vorhandenen Kerne nicht abdecken ---
  function unrealem(f) {
    var r = realm(f);
    return {
      f: f,
      unreal: !r.gedeckt,
      grund: r.gedeckt
        ? "durch " + r.realm + " gedeckt"
        : r.realm + " hat keinen Kern in diesem Repo",
      status: r.gedeckt ? "REAL" : "UNREAL"
    };
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var a = GEOUniverse(1);
    var r = realm(1);        // 1 → GEO4D, gedeckt
    var u = unrealem(5);     // 5 → 6D, NICHT gedeckt
    var ok = a === a &&
             a.indexOf("GEO‑UNIVERSE") >= 0 &&
             r.status === "REAL" &&
             u.status === "UNREAL";   // prüft wirklich beide Seiten
    return { ok: ok, alt: a, real: r, unreal: u };
  }

  return {
    GEOUniverse: GEOUniverse,   // ALT — unverändert
    realm: realm,               // NEU — Einteilung
    unrealem: unrealem,         // NEU — Ungedecktes
    test: test,
    SPIN: SPIN,
    REALM: REALM,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
