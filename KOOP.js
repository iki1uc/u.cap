/* ============================================================
   KOOP.js · Kooperation aller Teile · KEIN LOOP · KEIN POLLING
   index (Eingang) ↔ c.t.r.l (Kontrolle) ↔ c.t.r.l.ler (Lerner)
   ------------------------------------------------------------
   README-Sortierung:
   243 → 9   = index.html        — Eingang, LAUF läuft
   486 → 99  = c.t.r.l.html      — CTRL, Pumpe hält
   729 → 999 = c.t.r.l.ler.html  — Puppetmaster, MK.1 lernt
   HH.lauf = 243 + 486 + 729 in einem Repo
   ============================================================ */
"use strict";

var KOOP = (function () {
  // ---- 1 · DIE DREI TEILE ----
  var TEILE = {
    eingang:    { nr: 243, name: "index.html",       rolle: "Eingang",    ruf: "9"   },
    kontrolle:  { nr: 486, name: "c.t.r.l.html",     rolle: "Kontrolle",  ruf: "99"  },
    lerner:     { nr: 729, name: "c.t.r.l.ler.html", rolle: "Lerner",     ruf: "999" }
  };

  // ---- 2 · HH.lauf = 243 + 486 + 729 ----
  var HH_LAUF = TEILE.eingang.nr + TEILE.kontrolle.nr + TEILE.lerner.nr; // 1458

  // ---- 3 · KOOP-KANAL · BroadcastChannel · sendet UND empfängt ----
  var _koopBc = null, KOOP_NAME = "NCOS_729_KOOP";
  try {
    if (typeof BroadcastChannel !== "undefined") {
      _koopBc = new BroadcastChannel(KOOP_NAME);
    }
  } catch (e) { _koopBc = null; }

  // ---- 4 · KOOP-SENDE · nur bei Klick ----
  function sende(von, nachricht) {
    var paket = { von: von, nachricht: nachricht, t: Date.now() };
    if (_koopBc) { try { _koopBc.postMessage(paket); } catch (e) {} }
    safeSave("NCOS_729_KOOP_V1", paket);
    return paket;
  }

  // ---- 5 · KOOP-EMPFANG ----
  if (_koopBc) {
    _koopBc.onmessage = function (ev) {
      if (ev && ev.data && ev.data.von) {
        var out = document.getElementById("outKoop");
        if (out) {
          out.textContent = "KOOP von " + ev.data.von + ": " + ev.data.nachricht;
        }
        if (typeof zeugeHinzu === "function") {
          zeugeHinzu("KOOP empfangen von " + ev.data.von);
        }
      }
    };
  }

  // ---- 6 · KOOP-ZUSTAND · wer ist da ----
  function stand() {
    return {
      teile: TEILE,
      hhLauf: HH_LAUF,
      kanal: KOOP_NAME,
      bc: _koopBc ? "aktiv" : "fehlt",
      position: (typeof position !== "undefined") ? position : null,
      posName: (typeof posName === "function") ? posName(position) : null,
      rdy: (typeof RDY !== "undefined") ? (RDY.check().ok ? "OK" : "PRÜFEN") : "—",
      achsen: (typeof ACHSEN !== "undefined") ? ACHSEN : null,
      kette: (typeof KETTE !== "undefined") ? KETTE : null
    };
  }

  // ---- 7 · KOOP-SICHT · anzeigen ----
  function zeigen() {
    var s = stand();
    var out = document.getElementById("outKoop");
    if (!out) { return s; }
    out.textContent =
      "KOOP · alle Teile zusammen\n" +
      "Eingang   " + TEILE.eingang.nr + " → " + TEILE.eingang.ruf + "   " + TEILE.eingang.name + "   (LAUF läuft)\n" +
      "Kontrolle " + TEILE.kontrolle.nr + " → " + TEILE.kontrolle.ruf + "  " + TEILE.kontrolle.name + "   (CTRL hält)\n" +
      "Lerner    " + TEILE.lerner.nr + " → " + TEILE.lerner.ruf + " " + TEILE.lerner.name + "  (MK.1 lernt)\n" +
      "HH.lauf = " + TEILE.eingang.nr + " + " + TEILE.kontrolle.nr + " + " + TEILE.lerner.nr + " = " + HH_LAUF + "\n" +
      "Kanal: " + KOOP_NAME + " · " + s.bc + "\n" +
      "Position: " + s.position + " = " + s.posName + "\n" +
      "RDY: " + s.rdy + " · Achsen: " + s.achsen + " · Kette: " + s.kette.join(" ÷ → ") + "\n" +
      "Kein Loop. Kein Polling. Rechnen nur bei Klick.";
    if (typeof zeugeHinzu === "function") { zeugeHinzu("KOOP Sicht gezeigt"); }
    return s;
  }

  // ---- 8 · ÖFFENTLICH ----
  return {
    TEILE: TEILE,
    HH_LAUF: HH_LAUF,
    sende: sende,
    stand: stand,
    zeigen: zeigen,
    kanal: KOOP_NAME
  };
}());
