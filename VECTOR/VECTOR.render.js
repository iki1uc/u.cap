// VECTOR.render.js — 1 = es läuft. Ehrlich.
// Kein 6D, kein ∞. Jede Funktion baut aus f (Frame-Zähler) eine Zeichenkette.
// 120ms = Teletext-Takt, kein flüssiges Render. Absicht, steht jetzt im Code.
// Wenn #box fehlt, passiert nichts — kein Absturz, kein endloser Fehler.

(function () {
  "use strict";
  // Ein Korn pro Funktion: 9 Zeichen breit, aus f abgeleitet, deterministisch.
  function row(f, offset, chars) {
    var s = "";
    for (var i = 0; i < 9; i++) s += chars[(f + offset + i) % chars.length];
    return s;
  }
  function GEO4D(f)      { return "GEO4D    [" + row(f, 0, "·oO#") + "] f=" + f; }
  function GEO5D(f)      { return "GEO5D    [" + row(f, 2, "·+x*") + "] f=" + f; }
  function GEO_UNIVERSE(f){ return "UNIVERSE [" + row(f, 4, "·.°*") + "] f=" + f; }
  function GTA6_CHASE(f){ return "CHASE    [" + row(f, 1, "->=>") + "] f=" + f; }
  function GTA6_STORY(f){ return "STORY    [" + row(f, 3, "abc#") + "] f=" + f; }
  function AMIGA_MEGA(f){ return "AMIGA    [" + row(f, 5, "[]##") + "] f=" + f; }
  function SOUND_FFT(f) { return "FFT      [" + row(f, 6, " _|#") + "] f=" + f; }

  var f = 0;
  function tick() {
    var box = document.getElementById("box");
    if (!box) return; // kein Element = kein Render, kein Fehler
    f = f + 1; // kein ++ im Sinne von Zähler-Trick: f ist nur der Frame-Zähler
    var out = [
      GEO4D(f), GEO5D(f), GEO_UNIVERSE(f),
      GTA6_CHASE(f), GTA6_STORY(f), AMIGA_MEGA(f), SOUND_FFT(f)
    ].join("\n");
    box.textContent = out; // textContent, nicht innerHTML: zeigt nur an, führt nichts aus
  }

  window.VECTOR_ASCII = { tick: tick, f: function () { return f; } };
  // 120ms = Teletext-Takt, kein flüssiges Render.
  setInterval(function () { window.VECTOR_ASCII.tick(); }, 120);
})();
