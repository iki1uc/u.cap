/* VECTOR/1.js · GTA6_CHASE v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: GTA6_CHASE(f) gibt weiter 3 Zeilen zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR1 = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Symbol-Sätze: mehr Optionen, alte Symbole bleiben Standard ---
  var SETS = {
    klassisch: { car: ["🚗", "🚓"], cop: ["🚓", "🚨"], boom: ["🔥", "💥"], city: "🏙" },
    nacht:     { car: ["🏎️", "🚔"], cop: ["🚔", "🚨"], boom: ["💥", "⚡"], city: "🌃" },
    tag:       { car: ["🚙", "🚕"], cop: ["🚕", "👮"], boom: ["💨", "🔥"], city: "🏙️" },
    geo:       { car: ["▲", "◆"],   cop: ["■", "●"],   boom: ["✕", "★"], city: "▦" },
    minimal:   { car: ["o", "x"],   cop: ["x", "!"],   boom: ["*", "."], city: "-" }
  };

  // --- Muster: mehr Zeilen, mehr Formen ---
  var MUSTER = {
    drei: function (c, p, b, city) {
      return [c + "──" + city + "──" + p,
              p + "──" + b + "──" + c,
              b + "──" + p + "──" + city];
    },
    vier: function (c, p, b, city) {
      return [c + "──" + city + "──" + p,
              p + "──" + b + "──" + c,
              b + "──" + p + "──" + city,
              city + "──" + c + "──" + b];
    },
    kreuz: function (c, p, b, city) {
      return ["   " + c + "   ",
              city + p + city,
              b + city + b,
              "   " + p + "   "];
    },
    turm: function (c, p, b, city) {
      return [c, p, b, city, b, p, c];
    }
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function GTA6_CHASE(f) {
    var car  = f % 2 ? "🚗" : "🚓";
    var cop  = f % 3 ? "🚓" : "🚨";
    var boom = f % 4 ? "🔥" : "💥";
    var city = "🏙".repeat(10);
    return "\nGTA‑6 POLICE CHASE\n" +
      car + "──" + city + "──" + cop + "\n" +
      cop + "──" + boom + "──" + car + "\n" +
      boom + "──" + cop + "──" + city + "\n";
  }

  // --- tragbar + mehr Optionen: chase(f, opt) ---
  function chase(f, opt) {
    opt = opt || {};
    var s = SETS[opt.set] || SETS.klassisch;
    var m = MUSTER[opt.muster] || MUSTER.drei;
    var width = opt.breite || 10;
    var city = s.city.repeat(width);

    var car  = s.car[f % s.car.length];
    var cop  = s.cop[f % s.cop.length];
    var boom = s.boom[f % s.boom.length];

    var titel = opt.titel || "GTA‑6 POLICE CHASE";
    var zeilen = m(car, cop, boom, city);

    if (opt.kopf !== false) zeilen.unshift(titel);
    if (opt.meta) zeilen.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + zeilen.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = GTA6_CHASE(1) === GTA6_CHASE(1) &&
             GTA6_CHASE(2).indexOf("🚓") >= 0 &&
             chase(1, { set: "geo", muster: "kreuz" }).length > 0;
    return { ok: ok, alt: GTA6_CHASE(1), neu: chase(3, { set: "nacht", muster: "vier" }) };
  }

  return {
    GTA6_CHASE: GTA6_CHASE,   // ALT — unverändert
    chase: chase,             // NEU — tragbar, mehr Optionen
    test: test,
    SETS: SETS,
    MUSTER: MUSTER,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
