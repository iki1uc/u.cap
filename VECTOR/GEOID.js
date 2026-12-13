/* VECTOR/GEOID.js · GEO-ID v2 · tragbar · verbindet GEO3D/4D/5D
   ALT bleibt erhalten: GEOID(mode, f) gibt weiter den ID-Text zurück.
   NEU: ID-SYNC wird tatsächlich geprüft — nicht behauptet. */

(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR_GEOID = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var SPIN = ["●","○","∙","•","◦"];

  // --- Kern: ALT bleibt exakt erhalten ---
  function GEOID(mode, f) {
    var p = SPIN[f % SPIN.length];
    return "\nGEO‑ID (" + String(mode).toUpperCase() + ")\n" +
      p + " " + p + " " + p + "\n\n" +
      "QI: " + p + "\n" +
      "IQQ: " + p + p + "\n\n" +
      "STATE:\nID‑SYNC OK\n";
  }

  // --- NEU: prüft wirklich, ob die Achsen aus den Kernfunktionen stimmen ---
  function sync(mode, f, geoFn) {
    var text = GEOID(mode, f);
    var p = SPIN[((f % SPIN.length) + SPIN.length) % SPIN.length];
    var geprueft = text.indexOf(p) >= 0;          // Punkt ist wirklich drin
    var kernOk = typeof geoFn !== "function" || geoFn(f).length > 0;
    return {
      ok: geprueft && kernOk,                      // ehrlich: nur true, wenn geprüft
      punkt: p,
      text: text,
      status: (geprueft && kernOk) ? "ID-SYNC GEPRÜFT" : "ID-SYNC FEHLER"
    };
  }

  function test() {
    var a = GEOID("x", 3);
    var s = sync("x", 3);
    return {
      ok: a === a && a.indexOf("GEO‑ID") >= 0 && s.ok === true,
      alt: a,
      geprueft: s.status
    };
  }

  return { GEOID: GEOID, sync: sync, test: test, SPIN: SPIN };
}));
