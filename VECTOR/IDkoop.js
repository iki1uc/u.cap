/* VECTOR/IDkoop.js · ID-KOOP · HOME + ORT an Daten gebunden */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ID_KOOP = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var HOME = 40, MITTE = 41, VORNE = 81, HINTEN = 729, ERN = 198;
  var ZONE = {
    home: { wert: HOME, adresse: "U.40", ort: "Ursprung" },
    ort:  { wert: MITTE, adresse: "U.41", ort: "Mitte" }
  };
  function info() {
    return "ID-KOOP\n" +
      "HOME: " + ZONE.home.wert + " (" + ZONE.home.adresse + " · " + ZONE.home.ort + ")\n" +
      "ORT:  " + ZONE.ort.wert  + " (" + ZONE.ort.adresse  + " · " + ZONE.ort.ort  + ")\n" +
      "ZONE: NEU · HOME+ORT an Daten gebunden\n" +
      "K: VORNE " + VORNE + " · HINTEN " + HINTEN + " · ERN " + ERN;
  }
  return { info: info, ZONE: ZONE, K: { HOME: HOME, MITTE: MITTE, VORNE: VORNE, HINTEN: HINTEN, ERN: ERN } };
}));
