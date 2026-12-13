"use strict";

class VECTOR_PIPE12 {

    static STUFEN = 12;        // dein Name: PIPE12

    constructor(){
        this.pipe   = null;
        this.halt   = false;
        this.zeuge  = [];      // ZEUGE: liest nur, führt nichts aus
        this.zielId = "vectorPIPE12";
    }

    // ---- HALT = ZIEL: blockiert, löscht nicht ----
    haltSetzen(on){ this.halt = (on === undefined) ? true : !!on; }
    isHalt(){ return this.halt; }

    // ---- Zelle → Text, robust gegen fehlende Felder ----
    _zelleText(c){
        if (c === null || c === undefined)   return "·";
        if (typeof c !== "object")           return String(c);

        // erst was du nennst, dann was VECTOR.81 liefert
        if (c.score   !== undefined)         return String(c.score);
        if (c.gamma   !== undefined)         return String(c.gamma);
        if (c.pos     !== undefined)         return String(c.pos);
        return "?";
    }

    // ---- Stufe darf 2D ODER 3D sein ----
    _normalisiereStufe(stage){
        if (!Array.isArray(stage))           return { zeilen: [], form: "kein Array" };
        const ist2D = stage.every(z => Array.isArray(z));
        const zeilen = ist2D ? stage : [stage];
        const breite = zeilen.reduce((m, z) => Math.max(m, z.length), 0);
        return {
            zeilen, breite,
            form: ist2D ? zeilen.length + "×" + breite : "1D (" + stage.length + ")"
        };
    }

    // ---- dein Original, aber ehrlich und robust ----
    receivePipeline12(pipe){
        if (this.halt) {
            this.zeuge.push({ aktion: "receivePipeline12", blockiert: true });
            return { ok: false, grund: "HALT = ZIEL", blockiert: true };
        }

        this.pipe = pipe;

        if (!Array.isArray(pipe)) {
            const meldung = "pipe ist kein Array";
            this.zeuge.push({ aktion: "receivePipeline12", ok: false, grund: meldung });
            return { ok: false, grund: meldung };
        }

        const out = document.getElementById(this.zielId);
        if (!out) {
            const meldung = "Ziel-Element #" + this.zielId + " fehlt im DOM";
            this.zeuge.push({ aktion: "receivePipeline12", ok: false, grund: meldung, stufen: pipe.length });
            return { ok: false, grund: meldung, stufen: pipe.length };
        }

        // ---- EINMAL bauen, nicht 972-mal schreiben ----
        const teile = ["Pipeline 12"];
        const formen = [];

        pipe.forEach((stage, i) => {
            const g = this._normalisiereStufe(stage);
            formen.push(g.form);

            teile.push("Stufe " + (i + 1));
            g.zeilen.forEach(z => {
                teile.push(z.map(c => this._zelleText(c)).join(" "));
            });
        });

        out.textContent = teile.join("\n");   // textContent statt innerHTML

        const bericht = {
            aktion: "receivePipeline12", ok: true,
            stufen: pipe.length,
            erwartet: VECTOR_PIPE12.STUFEN,
            passt: pipe.length === VECTOR_PIPE12.STUFEN,
            formen
        };
        this.zeuge.push(bericht);
        return bericht;
    }

    // ---- ZEUGE: was ist passiert ----
    bericht(){
        if (!this.zeuge.length) return "noch kein receivePipeline12() gelaufen";
        return {
            aufrufe: this.zeuge.length,
            letzte:  this.zeuge[this.zeuge.length - 1],
            halt:    this.halt
        };
    }
}

window.VECTOR_PIPE12 = new VECTOR_PIPE12();
