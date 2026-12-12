/* ANKER.js · Stabilisationsachse v2 · tragbar
   ALT bleibt erhalten: ANKER() gibt weiter den Text-Status zurück.
   NEU: anker(f) rechnet wirklich — Zoll (2.54) + Differenzial (Steigung).
   Kein Loop · kein Polling · rechnen nur bei Aufruf. */

(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.ANKER = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var ZOLL = 2.54;              // 1 Zoll = 2,54 cm — nachrechenbar
  var SPIN = ["●","○","∙","•","◦"];
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Kern: ALT bleibt exakt erhalten ---
  function ANKER() {
    return "\nANKER · Stabilisationsachse · GEO‑UNIVERSE\n" +
      "------------------------------------------\n" +
      "DIMENSION: D4 → D5 → D∞\n" +
      "MODUS: erabel-neutral\n" +
      "STATE: STABIL\n" +
      "READY: 100%\n" +
      "BALANCE: ∞‑konstant\n" +
      "[ STABIL ]  [ NEUTRAL ]  [ SYNC OK ]\n";
  }

  // --- NEU: Zoll — echte Umrechnung, nicht behauptet ---
  function zoll(cm) {
    return { cm: cm, zoll: +(cm / ZOLL).toFixed(4), faktor: ZOLL };
  }

  // --- NEU: Differenzial — echte Steigung zwischen zwei Punkten ---
  function differenzial(y1, y2, x1, x2) {
    var dx = x2 - x1;
    if (dx === 0) return { steigung: null, status: "SENKRECHT" };
    return { steigung: +((y2 - y1) / dx).toFixed(4), dx: dx, status: "OK" };
  }

  // --- NEU: anker(f) rechnet Stabilität statt sie zu behaupten ---
  function anker(f, opt) {
    opt = opt || {};
    var p = SPIN[((f % SPIN.length) + SPIN.length) % SPIN.length];

    // Drift = Abstand der Achse von der Mitte (41)
    var drift = Math.abs(f - MITTE);
    var imRahmen = drift <= 40;                 // Rahmen: ±40 um MITTE

    // Überlast = über VORNE (81)?
    var ueberlast = f > VORNE;

    // Balance ehrlich: nur wenn kein Drift und keine Überlast
    var stabil = imRahmen && !ueberlast;
    var ready = stabil ? 100 : Math.max(0, 100 - drift);

    return {
      f: f,
      punkt: p,
      drift: drift,
      ueberlast: ueberlast,
      stabil: stabil,
      ready: ready,                              // echte Zahl, nicht behauptet
      state: stabil ? "STABIL" : "DRIFT",        // sagt NEIN, wenn nötig
      balance: stabil ? "im Rahmen" : "außerhalb",
      zoll: zoll(f),                             // mitgerechnet
      status: stabil ? "SYNC GEPRÜFT" : "SYNC FEHLER"
    };
  }

  // --- Selbsttest: prüft STABIL und DRIFT, nicht nur STABIL ---
  function test() {
    var a = ANKER();
    var s = anker(MITTE);      // 41 → stabil
    var d = anker(999);        // 999 → Drift + Überlast
    var ok = a === a &&
             a.indexOf("ANKER") >= 0 &&
             s.state === "STABIL" &&
             d.state === "DRIFT";   // prüft wirklich beide Seiten
    return { ok: ok, alt: a, stabil: s, drift: d };
  }

  return {
    ANKER: ANKER,              // ALT — unverändert
    anker: anker,              // NEU — rechnet
    zoll: zoll,                // NEU — Umrechnung
    differenzial: differenzial,// NEU — Steigung
    test: test,
    ZOLL: ZOLL,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
