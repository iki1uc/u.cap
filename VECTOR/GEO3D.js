/* VECTOR/GEO3D.js · GEO3D v2 · tragbar · mehr Optionen
   3.all = 3.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: GEO3D(f) gibt weiter X/Y/Z + QI/IQQ + DREHUNG zurück. */

(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR_GEO3D = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  var PUNKTE = {
    klassisch: ["●","○","·"],        // ALT
    kreis:     ["○","◌","◍"],
    klein:     ["·","∙","•"],
    gross:     ["⬤","◉","◎"],
    form:      ["◆","◇","■"],
    stern:     ["★","☆","✦"]
  };

  var ACHSEN = {
    klassisch: ["X","Y","Z"],        // ALT
    griech:    ["α","β","γ"],
    zahlen:    ["1","2","3"],
    himmel:    ["N","O","S"],
    uni:       ["a","b","c"]
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function GEO3D(f) {
    var d = ["●","○","·"];
    var p = function (i) { return d[(f + i) % d.length]; };

    return "\nGEO‑3D\n" +
      "X: " + p(1) + "   Y: " + p(2) + "\n" +
      "Z: " + p(3) + "\n\n" +
      "QI: " + p(1) + "\n" +
      "IQQ: " + p(2) + p(3) + "\n\n" +
      "DREHUNG:\n" +
      " ".repeat(f % 15) + "↺\n";
  }

  // --- tragbar + mehr Optionen: geo3d(f, opt) ---
  function geo3d(f, opt) {
    opt = opt || {};
    var d = PUNKTE[opt.punkte] || PUNKTE.klassisch;
    var achsen = ACHSEN[opt.achsen] || ACHSEN.klassisch;
    var drehBreite = opt.drehung || 15;
    var p = function (i) { return d[((f + i) % d.length + d.length) % d.length]; };

    var out = [opt.titel || "GEO‑3D"];
    out.push(achsen[0] + ": " + p(1) + "   " + achsen[1] + ": " + p(2));
    out.push(achsen[2] + ": " + p(3));
    out.push("");
    if (opt.qi !== false) {
      out.push("QI: " + p(1));
      out.push("IQQ: " + p(2) + p(3));
      out.push("");
    }
    out.push((opt.drehTitel || "DREHUNG") + ":");
    out.push(" ".repeat(((f % drehBreite) + drehBreite) % drehBreite) + (opt.drehZeichen || "↺"));
    if (opt.meta) out.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + out.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = GEO3D(1) === GEO3D(1) &&
             GEO3D(1).indexOf("↺") >= 0 &&
             GEO3D(2).length === GEO3D(1).length &&
             geo3d(1, { punkte: "stern", achsen: "griech" }).length > 0;
    return { ok: ok, alt: GEO3D(1), neu: geo3d(3, { punkte: "gross", achsen: "himmel" }) };
  }

  return {
    GEO3D: GEO3D,
    geo3d: geo3d,
    test: test,
    PUNKTE: PUNKTE,
    ACHSEN: ACHSEN,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
