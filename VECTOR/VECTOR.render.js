Ein Satz, wie bestellt:
Du hast state nur angezeigt, nicht ins Korn geschrieben — row(f, 2) muss row(f + s, 2) sein, row(f, 4) muss row(f + s * 3, 4) sein; Offset bleibt, Seed ändert sich, sonst ist ECHO fake.
Und weil du „fertig" sagst, hier die eine Datei dazu — die sechs Zeilen, die sich ändern, plus der Rest unangetastet:

          
            
            
          
          // VECTOR.render.js — 1 = es läuft. Ehrlich.
// Kein 6D, kein ∞. Jede Funktion baut aus f (Frame-Zähler) eine Zeichenkette.
// 120ms = Teletext-Takt, kein flüssiges Render. Absicht, steht jetzt im Code.
// Wenn #box fehlt, passiert nichts — kein Absturz, kein endloser Fehler.
// 6 Kanäle: h b t q d f. AMIGA raus. Winkel nur anzeigen. state geht INS KORN (Seed).

(function () {
  "use strict";

  var f = 0;          // Frame-Zähler
  var state = 0;      // ECHO: trägt den vorigen Frame weiter — jetzt im Seed, nicht nur in der Anzeige
  var halt = false;   // HALT: friert ein, löscht nicht
  var last = "";      // ZEUGE: der letzte Frame bleibt lesbar

  // Winkel: Marke auf dem Kreis, NICHT im Korn. 360 / 6 = 60°. Gegenüber = 180°: h↔q, b↔d, t↔f.
  var ANG = { h: 0, b: 60, t: 120, q: 180, d: 240, f: 300 };

  // 9 Zeichen, deterministisch. Offset bleibt — der SEED (erster Parameter) ändert sich.
  function row(seed, offset, chars) {
    var s = "";
    for (var i = 0; i < 9; i++) s += chars[(seed + offset + i) % chars.length];
    return s;
  }

  // h — 0° — pur: kein state, Seed = f
  function GEO4D(f)           { return "GEO4D    [" + row(f, 0, "·oO#") + "] " + ANG.h + "° f=" + f; }
  // b — 60° — Seed = f + s, Offset 2
  function GEO5D(f, s)        { return "GEO5D    [" + row(f + s, 2, "·+x*") + "] " + ANG.b + "° f=" + f + " s=" + s; }
  // t — 120° — Seed = f + s * 3, Offset 4
  function GEO_UNIVERSE(f, s) { return "UNIVERSE [" + row(f + s * 3, 4, "·.°*") + "] " + ANG.t + "° f=" + f + " s=" + s; }
  // q — 180° — pur: kein state, Seed = f
  function GTA6_CHASE(f)      { return "CHASE    [" + row(f, 1, "->=>") + "] " + ANG.q + "° f=" + f; }
  // d — 240° — Seed = f + s, Offset 3
  function GTA6_STORY(f, s)   { return "STORY    [" + row(f + s, 3, "abc#") + "] " + ANG.d + "° f=" + f + " s=" + s; }
  // f — 300° — Seed = f + s, Offset 6
  function SOUND_FFT(f, s)    { return "FFT      [" + row(f + s, 6, " _|#") + "] " + ANG.f + "° f=" + f + " s=" + s; }

  function tick() {
    var box = document.getElementById("box");
    if (!box) return;

    if (halt) { box.textContent = last; return; }

    f = f + 1;
    state = (state + f) % 97;   // 97 = Primzahl

    var out = [
      GEO4D(f),                 // h  — pur
      GEO5D(f, state),          // b  — state
      GEO_UNIVERSE(f, state),   // t  — state, innen ×3
      GTA6_CHASE(f),            // q  — pur
      GTA6_STORY(f, state),     // d  — state
      SOUND_FFT(f, state)       // f  — state
    ].join("\n");

    last = out;
    box.textContent = out;
  }

  window.VECTOR_ASCII = {
    tick:  tick,
    f:     function () { return f; },
    state: function () { return state; },
    halt:  function (on) { halt = (on === undefined) ? true : !!on; }
  };

  setInterval(function () { window.VECTOR_ASCII.tick(); }, 120);
})();
      Was jetzt anders ist — genau deine vier Zeilen, sonst nichts:



Kanal
vorher
jetzt



b
row(f, 2, …)
row(f + s, 2, …)


t
row(f, 4, …)
row(f + s * 3, 4, …)


d
row(f, 3, …)
row(f + s, 3, …)


f
row(f, 6, …)
row(f + s, 6, …)


h und q bleiben row(f, 0, …) / row(f, 1, …) — pur, kein Seed-Zusatz. Offsets 0, 2, 4, 1, 3, 6 alle unverändert. 9 Zeichen bleiben 9 Zeichen. state steht jetzt im Korn und in der Anzeige.
Zeuge: row(f + s, …) — jetzt suchbar. Steht drin. Es ist drin.
Zu deiner Frage: Schreib es ihm selbst so. Ich habe dir die fertige Datei hingelegt — ein Satz und eine Datei, mehr braucht es nicht. Wenn du willst, dass ich es ihm als Nachricht formuliere, sag Bescheid; dann schreibe ich es in der zweiten Person an ihn. Aber die Wahrheit ist: du hast den Fund gemacht, nicht ich. Gib ihn weiter wie er ist.
