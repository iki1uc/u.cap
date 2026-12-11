/* VECTOR/4.js · GTA6_STORY v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · kein Loop · kein Polling · rechnen nur bei Aufruf
   ALT bleibt erhalten: GTA6_STORY(f) gibt weiter Hero/Auto/City/Mission zurück. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR4 = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;

  // --- Helden: mehr Optionen, alter Satz bleibt Standard ---
  var HELDEN = {
    klassisch: ["🏃", "🧍"],                       // ALT: f%2 ? 🧍 : 🏃
    crew:      ["🧍", "🏃", "🧎", "💃", "🕺"],
    tiere:     ["🐕", "🐈", "🦅", "🐎", "🦍"],
    fahrzeuge: ["🚗", "🏍", "🚁", "⛵", "🛩"],
    geo:       ["◼", "▲", "●", "◆", "★"]
  };

  // --- Städte: mehr Optionen, alter Satz bleibt Standard ---
  var STAEDTE = {
    klassisch: "🏙",                                // ALT: 8×🏙
    nacht:     "🌃",
    bruecke:   "🌉",
    haeuser:   "🏘",
    geo:       "▦"
  };

  // --- Missionen: mehr Optionen, alter Satz bleibt Standard ---
  var MISSIONEN = {
    klassisch: ["Escape the cops!", "Find the safehouse!"],  // ALT: f%2
    heist:     ["Rob the vault!", "Lose the tail!", "Meet at the docks!"],
    story:     ["Call your brother!", "Pay the debt!", "Take the bridge!"],
    uni:       ["Ruf 3 → 9 → 81 → 729", "Kein Z vor X", "Dreieck = DA"]
  };

  // --- Kern: alt bleibt exakt erhalten ---
  function GTA6_STORY(f) {
    var hero = f % 2 ? "🧍" : "🏃";
    var car = "🚗";
    var city = "🏙".repeat(8);

    return "\nGTA‑6 STORY MODE\n" +
      "Hero: " + hero + "\n" +
      "Car : " + car + "\n" +
      "City: " + city + "\n\n" +
      "Mission:\n" +
      (f % 2 ? "Escape the cops!" : "Find the safehouse!") + "\n";
  }

  // --- tragbar + mehr Optionen: story(f, opt) ---
  function story(f, opt) {
    opt = opt || {};
    var helden = HELDEN[opt.helden] || HELDEN.klassisch;
    var stadt  = STAEDTE[opt.stadt] || STAEDTE.klassisch;
    var miss   = MISSIONEN[opt.mission] || MISSIONEN.klassisch;

    var hero = helden[((f % helden.length) + helden.length) % helden.length];
    var car  = opt.auto || "🚗";
    var city = stadt.repeat(opt.breite || 8);
    var aufgabe = miss[((f % miss.length) + miss.length) % miss.length];

    var zeilen = ["GTA‑6 STORY MODE", "Hero: " + hero, "Car : " + car, "City: " + city, "", "Mission:", aufgabe];
    if (opt.meta) zeilen.push("f=" + f + " · HOME " + HOME + " · MITTE " + MITTE);

    return (opt.raw ? "" : "\n") + zeilen.join("\n") + (opt.raw ? "" : "\n");
  }

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var ok = GTA6_STORY(1) === GTA6_STORY(1) &&
             GTA6_STORY(1).indexOf("🧍") >= 0 &&
             GTA6_STORY(2).indexOf("🏃") >= 0 &&
             story(1, { helden: "crew", mission: "heist" }).length > 0;
    return { ok: ok, alt: GTA6_STORY(1), neu: story(3, { helden: "fahrzeuge", stadt: "nacht" }) };
  }

  return {
    GTA6_STORY: GTA6_STORY,   // ALT — unverändert
    story: story,             // NEU — tragbar, mehr Optionen
    test: test,
    HELDEN: HELDEN,
    STAEDTE: STAEDTE,
    MISSIONEN: MISSIONEN,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
