/* VECTOR/GEO4D.js · GEO4D v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: GEO4D(f) gibt weiter X/Y/Z/W + QI/IQQ + Rotation zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR_GEO4D = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Punkt-Sätze: mehr Optionen, alter Satz bleibt Standard ---
  var PUNKTE = {
    klassisch: ["●","○","·","∙","•"],           // ALT
    kreis:     ["○","◌","◍","◎","●"],
    klein:     ["·","∙","•","◦","○"],
    gross:     ["⬤","◉","◎","●","◯"],
    form:      ["◆","◇","■","□","▲"],
    stern:     ["★","☆","✦","✧","✩"]
  };

  // --- Achsen-Formen: X/Y/Z/W bleiben Standard ---
  var ACHSEN = {
    klassisch: ["X","Y","Z","W"],               // ALT
    griech:    ["α","β","γ","δ"],
    zahlen:    ["1","2","3","4"],
    himmel:    ["N","O","S","W"],
    uni:       ["a","b","c","d"]
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function GEO4D(f) {
    var d = ["●","○","·","∙","•"];
    var p = function (i) { return d[(f + i) % d.length]; };

    return "\nGEO‑4D\n" +
      "X: " + p(1) + "   Y: " + p(2) + "\n" +
      "Z: " + p(3) + "   W: " + p(4) + "\n\n" +
      "QI: " + p(1) + "\n" +
      "IQQ: " + p(2) + p(3) + "\n\n" +
      "ROTATION:\n" +
      " ".repeat(f % 20) + "↻\n";
  }

  // --- tragbar + mehr Optionen: geo4d(f, opt) ---
  function geo4d(f, opt) {
    opt = opt || {};
    var d = PUNKTE[opt.punkte] || PUNKTE.klassisch;
    var achsen = ACHSEN[opt.achsen] || ACHSEN.klassisch;
    var rotBreite = opt.rotation || 20;
    var p = function (i) { return d[((f + i) % d.length + d.length) % d.length]; };

    var out = [opt.titel || "GEO‑4D"];
    out.push(achsen[0] + ": " + p(1) + "   " + achsen[1] + ": " + p(2));
    out.push(achsen[2] + ": " + p(3) + "   " + achsen[3] + ": " + p(4));
    out.push("");
    if (opt.qi !== false) {
      out.push("QI: " + p(1));
      out.push("IQQ: " + p(2) + p(3));
      out.push("");
    }
    out.push((opt.rotTitel || "ROTATION") + ":");
    out.push(" ".repeat(((f % rotBreite) + rotBreite) % rotBreite) + (opt.rotZeichen || "↻"));
    if (opt.meta) out.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + out.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = GEO4D(1) === GEO4D(1) &&
             GEO4D(1).indexOf("●") >= 0 &&
             GEO4D(2).length === GEO4D(1).length &&
             geo4d(1, { punkte: "stern", achsen: "griech" }).length > 0;
    return { ok: ok, alt: GEO4D(1), neu: geo4d(3, { punkte: "gross", achsen: "himmel" }) };
  }

  return {
    GEO4D: GEO4D,           // ALT — unverändert
    geo4d: geo4d,           // NEU — tragbar, mehr Optionen
    test: test,
    PUNKTE: PUNKTE,
    ACHSEN: ACHSEN,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
