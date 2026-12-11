/* VECTOR/9.js · SOUND_FFT v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: SOUND_FFT(f) gibt weiter 3 Zeilen à 7 Balken zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR9 = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Balken-Sätze: mehr Optionen, alter Satz bleibt Standard ---
  var BARS = {
    klassisch: ["▁","▂","▃","▄","▅","▆","▇","█"],   // ALT
    bloecke:   [" ","▁","▂","▃","▄","▅","▆","█"],
    schatten:  ["░","▒","▓","█"],
    linien:    ["_","-","=","≡","#","█"],
    punkte:    ["·","•","●","◉","⬤"],
    geo:       ["▁","▃","▅","▇","█"]
  };

  // --- Muster: mehr Zeilen-Formen, alte 3 Zeilen bleiben Standard ---
  var MUSTER = {
    klassisch: [[1,3,5,7,2,4,6], [7,6,5,4,3,2,1], [4,2,6,1,7,3,5]],  // ALT
    treppe:    [[1,2,3,4,5,6,7], [7,6,5,4,3,2,1], [1,3,5,7,2,4,6]],
    welle:     [[1,3,5,7,5,3,1], [7,5,3,1,3,5,7], [2,4,6,7,6,4,2]],
    turm:      [[7,5,3,1,3,5,7], [1,3,5,7,5,3,1], [4,4,4,4,4,4,4]],
    uni:       [[3,9,8,1,7,2,9], [7,2,9,3,9,8,1], [9,8,1,7,2,9,3]]
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function SOUND_FFT(f) {
    var bars = ["▁","▂","▃","▄","▅","▆","▇","█"];
    var b = function (i) { return bars[(f + i) % bars.length]; };

    return "\nSOUND‑FFT‑BASS\n" +
      b(1) + " " + b(3) + " " + b(5) + " " + b(7) + " " + b(2) + " " + b(4) + " " + b(6) + "\n" +
      b(7) + " " + b(6) + " " + b(5) + " " + b(4) + " " + b(3) + " " + b(2) + " " + b(1) + "\n" +
      b(4) + " " + b(2) + " " + b(6) + " " + b(1) + " " + b(7) + " " + b(3) + " " + b(5) + "\n";
  }

  // --- tragbar + mehr Optionen: fft(f, opt) ---
  function fft(f, opt) {
    opt = opt || {};
    var bars = BARS[opt.bars] || BARS.klassisch;
    var muster = MUSTER[opt.muster] || MUSTER.klassisch;
    var breite = opt.breite || 7;
    var zeilenAnz = opt.zeilen || muster.length;
    var b = function (i) { return bars[((f + i) % bars.length + bars.length) % bars.length]; };

    var out = [opt.titel || "SOUND‑FFT‑BASS"];
    for (var z = 0; z < zeilenAnz; z++) {
      var reihe = muster[z % muster.length];
      var teile = [];
      for (var k = 0; k < breite; k++) teile.push(b(reihe[k % reihe.length]));
      out.push(teile.join(" "));
    }
    if (opt.meta) out.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + out.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = SOUND_FFT(1) === SOUND_FFT(1) &&
             SOUND_FFT(1).indexOf("▁") >= 0 &&
             SOUND_FFT(2).length === SOUND_FFT(1).length &&
             fft(1, { bars: "schatten", muster: "welle" }).length > 0;
    return { ok: ok, alt: SOUND_FFT(1), neu: fft(3, { bars: "linien", muster: "turm" }) };
  }

  return {
    SOUND_FFT: SOUND_FFT,   // ALT — unverändert
    fft: fft,               // NEU — tragbar, mehr Optionen
    test: test,
    BARS: BARS,
    MUSTER: MUSTER,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
