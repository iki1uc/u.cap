/* VECTOR/GEO5D.js · GEO5D v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: GEO5D(f) gibt weiter X/Y/Z/W/V + QI/IQQ + SPIN zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR_GEO5D = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Punkt-Sätze: mehr Optionen, alter Satz bleibt Standard ---
  var PUNKTE = {
    klassisch: ["●","○","·","∙","•","◦"],       // ALT (6 Zeichen)
    kreis:     ["○","◌","◍","◎","●","◉"],
    klein:     ["·","∙","•","◦","○","∘"],
    gross:     ["⬤","◉","◎","●","◯","○"],
    form:      ["◆","◇","■","□","▲","△"],
    stern:     ["★","☆","✦","✧","✩","✪"],
    pfeil:     ["↑","↗","→","↘","↓","↙"]
  };

  // --- Achsen-Formen: X/Y/Z/W/V bleiben Standard (5 Achsen) ---
  var ACHSEN = {
    klassisch: ["X","Y","Z","W","V"],           // ALT
    griech:    ["α","β","γ","δ","ε"],
    zahlen:    ["1","2","3","4","5"],
    himmel:    ["N","O","S","W","Z"],
    uni:       ["a","b","c","d","e"]
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function GEO5D(f) {
    var d = ["●","○","·","∙","•","◦"];
    var p = function (i) { return d[(f + i) % d.length]; };

    return "\nGEO‑5D\n" +
      "X: " + p(1) + "   Y: " + p(2) + "\n" +
      "Z: " + p(3) + "   W: " + p(4) + "\n" +
      "V: " + p(5) + "\n\n" +
      "QI: " + p(1) + "\n" +
      "IQQ: " + p(2) + p(3) + "\n\n" +
      "SPIN:\n" +
      " ".repeat(f % 25) + "⟳\n";
  }

  // --- tragbar + mehr Optionen: geo5d(f, opt) ---
  function geo5d(f, opt) {
    opt = opt || {};
    var d = PUNKTE[opt.punkte] || PUNKTE.klassisch;
    var achsen = ACHSEN[opt.achsen] || ACHSEN.klassisch;
    var spinBreite = opt.spin || 25;
    var p = function (i) { return d[((f + i) % d.length + d.length) % d.length]; };

    var out = [opt.titel || "GEO‑5D"];
    out.push(achsen[0] + ": " + p(1) + "   " + achsen[1] + ": " + p(2));
    out.push(achsen[2] + ": " + p(3) + "   " + achsen[3] + ": " + p(4));
    out.push(achsen[4] + ": " + p(5));
    out.push("");
    if (opt.qi !== false) {
      out.push("QI: " + p(1));
      out.push("IQQ: " + p(2) + p(3));
      out.push("");
    }
    out.push((opt.spinTitel || "SPIN") + ":");
    out.push(" ".repeat(((f % spinBreite) + spinBreite) % spinBreite) + (opt.spinZeichen || "⟳"));
    if (opt.meta) out.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + out.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = GEO5D(1) === GEO5D(1) &&
             GEO5D(1).indexOf("⟳") >= 0 &&
             GEO5D(2).length === GEO5D(1).length &&
             GEO5D(1).indexOf("V:") >= 0 &&
             geo5d(1, { punkte: "pfeil", achsen: "griech" }).length > 0;
    return { ok: ok, alt: GEO5D(1), neu: geo5d(3, { punkte: "gross", achsen: "himmel" }) };
  }

  return {
    GEO5D: GEO5D,           // ALT — unverändert
    geo5d: geo5d,           // NEU — tragbar, mehr Optionen
    test: test,
    PUNKTE: PUNKTE,
    ACHSEN: ACHSEN,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
