/* VECTOR/3.js · AMIGA_MEGA v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: AMIGA_MEGA(f) gibt weiter 3 Balken-Zeilen zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR3 = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Balken-Sätze: mehr Optionen, alter Satz bleibt Standard ---
  var BARS = {
    klassisch: ["██████████", "▓▓▓▓▓▓▓▓▓", "▒▒▒▒▒▒▒▒▒", "░░░░░░░░░"],
    dicht:     ["██████████", "█████████▓", "████████▓▓", "███████▓▓▓"],
    schach:    ["█▓█▓█▓█▓█▓", "▓█▓█▓█▓█▓█", "█▓█▓█▓█▓█▓", "▓█▓█▓█▓█▓█"],
    geo:       ["▬▬▬▬▬▬▬▬▬▬", "▭▭▭▭▭▭▭▭▭▭", "◼◼◼◼◼◼◼◼◼◼", "◾◾◾◾◾◾◾◾◾◾"],
    wellen:    ["≈≈≈≈≈≈≈≈≈≈", "∼∼∼∼∼∼∼∼∼∼", "∿∿∿∿∿∿∿∿∿∿", "⌇⌇⌇⌇⌇⌇⌇⌇⌇⌇"],
    minimal:   ["==========", "----------", "__________", ".........."]
  };

  // --- Scroll-Texte: mehr Optionen, alter Text bleibt Standard ---
  var SCROLLS = {
    klassisch: " AMIGA · VECTOR · ULTRA · GEO‑UNIVERSE ",
    boot:      " KICKSTART · 512K · COPPER · BLITTER · 68000 ",
    demo:      " BOING · STATE OF THE ART · RED SECTOR · 9 FINGERS ",
    vector:    " 3 → 9 → 81 → 729 → 3 · MITTE 41 · HOME 40 ",
    uni:       " ERN 198 · DREIECK = DA · KEIN LOOP · KEIN POLLING "
  };

  // --- Muster: mehr Zeilen/Formen ---
  var MUSTER = {
    drei: function (b) { return [b[0], b[1], b[2]]; },
    vier: function (b) { return [b[0], b[1], b[2], b[3]]; },
    turm: function (b) { return [b[3], b[2], b[1], b[0], b[1], b[2], b[3]]; },
    spiegel: function (b) { return [b[0], b[1], b[2], b[3], b[2], b[1], b[0]]; }
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function AMIGA_MEGA(f) {
    var bars = ["██████████", "▓▓▓▓▓▓▓▓▓", "▒▒▒▒▒▒▒▒▒", "░░░░░░░░░"];
    var scroll = " AMIGA · VECTOR · ULTRA · GEO‑UNIVERSE ".repeat(2);
    var pos = f % scroll.length;

    return "\nAMIGA‑MEGA‑DEMO\n" +
      scroll.slice(pos) + scroll.slice(0, pos) + "\n\n" +
      bars[f % 4] + "\n" +
      bars[(f + 1) % 4] + "\n" +
      bars[(f + 2) % 4] + "\n";
  }

  // --- tragbar + mehr Optionen: mega(f, opt) ---
  function mega(f, opt) {
    opt = opt || {};
    var bars = BARS[opt.bars] || BARS.klassisch;
    var text = (SCROLLS[opt.scroll] || SCROLLS.klassisch).repeat(opt.wiederholung || 2);
    var m = MUSTER[opt.muster] || MUSTER.drei;
    var pos = f % text.length;

    var titel = opt.titel || "AMIGA‑MEGA‑DEMO";
    var zeilen = [titel, text.slice(pos) + text.slice(0, pos), ""];
    zeilen = zeilen.concat(m(bars));
    if (opt.meta) zeilen.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + zeilen.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = AMIGA_MEGA(1) === AMIGA_MEGA(1) &&
             AMIGA_MEGA(2).indexOf("▓") >= 0 &&
             mega(1, { bars: "geo", muster: "turm" }).length > 0;
    return { ok: ok, alt: AMIGA_MEGA(1), neu: mega(3, { bars: "wellen", muster: "vier" }) };
  }

  return {
    AMIGA_MEGA: AMIGA_MEGA,   // ALT — unverändert
    mega: mega,               // NEU — tragbar, mehr Optionen
    test: test,
    BARS: BARS,
    SCROLLS: SCROLLS,
    MUSTER: MUSTER,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
