"use strict";

class VECTOR_ORBIT {

    constructor(){
        this.orbit   = null;
        this.halt    = false;
        this.zeuge   = [];        // ZEUGE: liest nur, führt nichts aus
        this.zielId  = "vectorORBIT";
    }

    // ---- HALT = ZIEL: blockiert, löscht nicht ----
    haltSetzen(on){ this.halt = (on === undefined) ? true : !!on; }
    isHalt(){ return this.halt; }

    // ---- Zelle → Anzeigetext, robust gegen fehlende Felder ----
    _zelleText(c){
        if (c === null || c === undefined)      return "·";
        if (typeof c !== "object")              return String(c);

        // Reihenfolge: erst was du nennst, dann was VECTOR.81 liefert
        if (c.orbitLevel !== undefined)         return String(c.orbitLevel);
        if (c.gamma !== undefined)              return String(c.gamma);
        if (c.pos !== undefined)                return String(c.pos);
        return "?";
    }

    // ---- data darf 1D ODER 2D sein ----
    _normalisiere(data){
        if (!Array.isArray(data)) return { zeilen: [], breite: 0, hoehe: 0, form: "kein Array" };

        const ist2D = data.every(z => Array.isArray(z));
        const zeilen = ist2D ? data : [data];
        const hoehe  = zeilen.length;
        const breite = zeilen.reduce((m, z) => Math.max(m, z.length), 0);

        return {
            zeilen, breite, hoehe,
            form: ist2D ? hoehe + "×" + breite : "1D (" + data.length + ")"
        };
    }

    // ---- dein Original, aber ehrlich und robust ----
    receiveOrbit(data){
        if (this.halt) {
            this.zeuge.push({ aktion: "receiveOrbit", blockiert: true });
            return { ok: false, grund: "HALT = ZIEL", blockiert: true };
        }

        this.orbit = data;
        const g = this._normalisiere(data);

        const out = document.getElementById(this.zielId);
        if (!out) {
            // NICHT still raus: melden, was fehlt.
            const meldung = "Ziel-Element #" + this.zielId + " fehlt im DOM";
            this.zeuge.push({ aktion: "receiveOrbit", ok: false, grund: meldung, form: g.form });
            return { ok: false, grund: meldung, form: g.form };
        }

        // ---- Text bauen, DANN escapen, DANN einsetzen ----
        const text = g.zeilen.map(z =>
            z.map(c => this._zelleText(c)).join(" ")
        ).join("\n");

        out.textContent = "CXR Orbit\n" + text;   // textContent statt innerHTML

        this.zeuge.push({
            aktion: "receiveOrbit", ok: true,
            form: g.form, zellen: g.hoehe * g.breite
        });
        return { ok: true, form: g.form, zellen: g.hoehe * g.breite };
    }

    // ---- ZEUGE: was ist passiert ----
    bericht(){
        if (!this.zeuge.length) return "noch kein receiveOrbit() gelaufen";
        return {
            aufrufe: this.zeuge.length,
            letzte:  this.zeuge[this.zeuge.length - 1],
            halt:    this.halt
        };
    }
}

window.VECTOR_ORBIT = new VECTOR_ORBIT();
