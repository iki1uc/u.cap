/* VECTOR/12.js · VECTOR_BRIDGE + VECTOR_ASCII v2 · tragbar · mehr Optionen
   4.all = 4.u + 2.u + Dreieck · rechnen nur bei Aufruf · Loop optional, Standard aus
   ALT bleibt erhalten: send(data), tick(), setInterval(120) auf Wunsch. */

(function (root, factory) {
  // tragbar: Browser (window), Node (module), AMD — überall ladbar
  if (typeof module === "object" && module.exports) module.exports = factory();
  else if (typeof define === "function" && define.amd) define(factory);
  else root.VECTOR12 = factory(root);
}(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  // --- feste Konstanten (unverändert) ---
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;
  var TICK_MS = 120;   // ALT: 120 ms — bleibt Standard, aber nur auf Wunsch

  // --- Renderer: alt fest verdrahtet, neu injizierbar (Fallback = Stub) ---
  function stub(name) {
    return function (f) { return name + "(" + f + ")"; };
  }
  var RENDERER = {
    geo4d:  (root && root.GEO4D)          || stub("GEO4D"),
    gta:    (root && root.GTA6_CHASE)     || stub("GTA6_CHASE"),
    amiga:  (root && root.AMIGA_SCROLL)   || stub("AMIGA_SCROLL"),
    sound:  (root && root.SOUND_BASS)     || stub("SOUND_BASS")
  };

  // --- BRIDGE: alt bleibt exakt erhalten + Rückkanal ---
  var VECTOR_BRIDGE = {
    send: function (data) {
      if (root && root.iki1uc) {
        root.iki1uc.receive(data);
        return { gesendet: true, an: "iki1uc" };
      } else {
        if (root && root.console) {
          root.console.warn("iki1uc not loaded, VECTOR fallback active.");
        }
        return { gesendet: false, an: "fallback" };   // NEU: Antwort statt still
      }
    }
  };

  // --- ASCII: alt bleibt erhalten, Loop wird optional ---
  var VECTOR_ASCII = {
    frame: 0,
    renderer: RENDERER,
    bridge: VECTOR_BRIDGE,
    zielId: "vectorASCII",
    _timer: null,

    tick: function (opt) {
      opt = opt || {};
      this.frame++;
      var f = this.frame;
      var r = opt.renderer || this.renderer;

      var out = {
        geo4d: r.geo4d(f),
        gta:   r.gta(f),
        amiga: r.amiga(f),
        sound: r.sound(f)
      };

      var antwort = (opt.bridge || this.bridge).send(out);

      var id = opt.zielId || this.zielId;
      var ziel = (root && root.document && root.document.getElementById)
        ? root.document.getElementById(id) : null;
      if (ziel) {
        ziel.innerHTML = out.geo4d + "\n\n" + out.gta + "\n\n" + out.amiga + "\n\n" + out.sound;
      }

      return { frame: f, out: out, bridge: antwort };
    },

    // NEU: Loop nur auf Wunsch — Standard: kein Dauerlauf
    start: function (ms) {
      var self = this;
      if (self._timer) return false;
      self._timer = setInterval(function () { self.tick(); }, ms || TICK_MS);
      return true;
    },

    stop: function () {
      if (this._timer) { clearInterval(this._timer); this._timer = null; }
      return true;
    }
  };

  // --- Selbsttest: rechnen nur bei Aufruf, kein Loop ---
  function test() {
    var a = VECTOR_ASCII.tick();
    var b = VECTOR_ASCII.tick();
    var ok = b.frame === a.frame + 1 &&
             typeof a.out.geo4d === "string" &&
             VECTOR_BRIDGE.send({ x: 1 }).gesendet === false; // kein iki1uc in Node
    return { ok: ok, letzterFrame: b.frame, bridge: VECTOR_BRIDGE.send({ x: 1 }) };
  }

  return {
    VECTOR_BRIDGE: VECTOR_BRIDGE,   // ALT — unverändert
    VECTOR_ASCII: VECTOR_ASCII,     // ALT — plus start/stop
    test: test,
    TICK_MS: TICK_MS,
    K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN }
  };
}));
