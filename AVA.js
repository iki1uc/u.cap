/* ============================================================
   AVA.js · v2 · NEUE WAHRHEITEN
   atom · element · move · use · user · move · arbeit/work
   time · clock · stretch · patch · dispatch
   ------------------------------------------------------------
   ALT (entfernt): setInterval(loadLayer, 2000)  ← Loop + Polling
   NEU: dispatch NUR BEI KLICK. Kein Loop. Kein Polling.
   ============================================================ */
"use strict";

(function () {
  // ---- 1 · ATOM · kleinste Einheit ----
  var ATOM = {
    a: { name: "atom", achse: "X", ruf: 3,  gewicht: 33 },
    b: { name: "element", achse: "Y", ruf: 9,  gewicht: 66 },
    c: { name: "continuum", achse: "Z", ruf: 81, gewicht: 99 }
  };

  // ---- 2 · LAYER · was dispatcht werden kann ----
  var LAYERS = [
    { id: 0, name: "OUR",       url: "OUR/index.html",       achse: "X" },
    { id: 1, name: "AQUA",      url: "AQUA/index.html",      achse: "Y" },
    { id: 2, name: "ICE",       url: "ICE/index.html",       achse: "Y" },
    { id: 3, name: "RESPO",     url: "RESPO/index.html",     achse: "Z" },
    { id: 4, name: "VITALITY",  url: "VITALITY.html",        achse: "Z" }
  ];

  // ---- 3 · ZUSTAND · kein Auto-Loop ----
  var pos = 0;
  var clock = { takt: 0, letzter: null, laeuft: false };
  var work = { klicks: 0, dispatcht: 0, gepatcht: 0, gestretcht: 0 };
  var user = { bewegt: false, richtung: null };

  // ---- 4 · TIME · CLOCK · nur bei Klick ----
  function clockTakt() {
    clock.takt += 1;
    clock.letzter = new Date().toISOString();
    return clock.takt;
  }

  // ---- 5 · STRETCH · dehnen 3→9→81→729 ----
  var STRETCH = [3, 9, 81, 729, 3];
  var stretchIdx = 0;
  function stretch() {
    stretchIdx = (stretchIdx + 1) % STRETCH.length;
    work.gestretcht += 1;
    return STRETCH[stretchIdx];
  }

  // ---- 6 · PATCH · flicken ----
  function patch(target) {
    work.gepatcht += 1;
    return target || "RESPO_404.html";
  }

  // ---- 7 · DISPATCH · ausliefern · NUR BEI KLICK ----
  function dispatch(frameId, statusId) {
    var frame = document.getElementById(frameId || "geoFrame");
    var status = document.getElementById(statusId || "avaStatus");
    if (!frame) { return false; }

    var layer = LAYERS[pos];
    var takt = clockTakt();          // clock taktet
    work.klicks += 1;                // work zählt

    // fetch ist ein Klick-Vorgang, kein Loop
    fetch(layer.url)
      .then(function (res) {
        var url = res.ok ? layer.url : patch("RESPO_404.html");
        frame.src = url;
        work.dispatcht += 1;
        if (status) {
          status.textContent = "DISPATCH " + layer.name + " · Takt " + takt +
            " · " + (res.ok ? "OK" : "404 → RESPO");
        }
        return url;
      })
      .catch(function () {
        var url = patch("RESPO_404.html");
        frame.src = url;
        work.dispatcht += 1;
        if (status) {
          status.textContent = "DISPATCH " + layer.name + " · Takt " + takt + " · 404 → RESPO";
        }
      });

    pos = (pos + 1) % LAYERS.length;   // move: weiter zum nächsten Element
    return true;
  }

  // ---- 8 · MOVE · der USER bewegt selbst ----
  function move(richtung) {
    if (richtung === "W") { pos = (pos - 1 + LAYERS.length) % LAYERS.length; }
    if (richtung === "S") { pos = (pos + 1) % LAYERS.length; }
    user.bewegt = true;
    user.richtung = richtung;
    return LAYERS[pos];
  }

  // ---- 9 · USE · der USER benutzt (Klick) ----
  function use(layerId) {
    if (typeof layerId === "number" && layerId >= 0 && layerId < LAYERS.length) {
      pos = layerId;
    }
    return dispatch("geoFrame", "avaStatus");
  }

  // ---- 10 · ÖFFENTLICH ----
  window.AVA = {
    ATOM: ATOM,
    LAYERS: LAYERS,
    dispatch: dispatch,
    use: use,
    move: move,
    stretch: stretch,
    patch: patch,
    clock: clock,
    work: work,
    user: user,
    status: function () {
      return {
        position: pos,
        layer: LAYERS[pos].name,
        takt: clock.takt,
        klicks: work.klicks,
        dispatcht: work.dispatcht,
        gestretcht: work.gestretcht,
        gepatcht: work.gepatcht,
        user: user
      };
    }
  };

  // ---- 11 · KEIN setInterval · KEIN Polling ----
  // ALT: setInterval(loadLayer, 2000);   ← ENTFERNT
  // NEU: nur window.AVA.dispatch() bei Klick.

  // ---- 12 · AUTO-BIND · wenn Buttons da sind ----
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-ava]");
    if (!t) { return; }
    var cmd = t.getAttribute("data-ava");
    if (cmd === "dispatch") { dispatch(); }
    if (cmd === "next") { move("S"); dispatch(); }
    if (cmd === "prev") { move("W"); dispatch(); }
    if (cmd === "stretch") { stretch(); }
    if (cmd === "patch") { patch(); }
  });

  // ---- 13 · START · einmal, kein Loop ----
  if (typeof window !== "undefined") {
    window.addEventListener("load", function () {
      // Einmaliger Start-Dispatch, wenn Frame existiert. Kein Loop danach.
      if (document.getElementById("geoFrame")) { dispatch("geoFrame", "avaStatus"); }
    });
  }
}());
