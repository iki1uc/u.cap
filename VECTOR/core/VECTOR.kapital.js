"use strict";

class VECTOR_KAPITAL {

    // ---- Konstanten sichtbar, nicht versteckt ----
    static FAKTOR   = 7;      // base = Länge × 7   (dein Original)
    static MODULUS  = 33;     // bonus = gamma % 33 (dein Original)
    static SCHWELLE = 50;     // > 50 → WIN         (dein Original)

    constructor(){
        this.halt    = false;
        this.zeuge   = [];     // ZEUGE: liest nur, führt nichts aus
        this.zaehler = 0;      // wie oft potent() gerufen wurde
    }

    // ---- HALT = ZIEL: blockiert, löscht nicht ----
    haltSetzen(on){ this.halt = (on === undefined) ? true : !!on; }
    isHalt(){ return this.halt; }

    // ---- dein Original, unverändert in der Rechnung ----
    potent(name){
        if (this.halt) {
            return { name, kapital: null, status: "HALT = ZIEL", blockiert: true };
        }
        if (typeof name !== "string" || name.length === 0) {
            return { name, kapital: null, status: "LEER", blockiert: false };
        }

        const base  = name.length * VECTOR_KAPITAL.FAKTOR;
        const g     = GAM.gamma();                       // genau wie vorher
        const bonus = g % VECTOR_KAPITAL.MODULUS;
        const score = base + bonus;

        this.zaehler++;
        this.zeuge.push({ name, base, gamma: g, bonus, score });

        // ---- dreistufig statt binär: WIN / RENAME / HALT ----
        let status;
        if (score > VECTOR_KAPITAL.SCHWELLE)      status = "WIN";
        else if (score === VECTOR_KAPITAL.SCHWELLE) status = "ZIEL";   // genau 50 = Ziel
        else                                        status = "RENAME";

        return { name, base, gamma: g, bonus, kapital: score, status };
    }

    // ---- ZEUGE: sagt ehrlich, ob gamma variiert ----
    bericht(){
        if (!this.zeuge.length) return "noch kein potent() gelaufen";
        const gammas = this.zeuge.map(z => z.gamma);
        const einzig = new Set(gammas.map(String));
        const namen  = this.zeuge.map(z => z.name);

        return {
            aufrufe: this.zeuge.length,
            namen: namen,
            verschiedeneGamma: einzig.size,
            gammaKonstant: einzig.size === 1,
            ersteGamma: gammas.slice(0, 5),
            hinweis: einzig.size === 1
                ? "gamma ist konstant → potent(name) ist deterministisch"
                : "gamma variiert → potent(name) hängt von der Aufruf-Reihenfolge ab"
        };
    }

    // ---- Batch: viele Namen auf einmal, ohne zu raten ----
    kette(namen){
        if (!Array.isArray(namen)) return [];
        return namen.map(n => this.potent(n));
    }

    // ---- ZEUGE: welche Namen sind WIN, welche RENAME ----
    bilanz(){
        const win    = this.zeuge.filter(z => z.score >  VECTOR_KAPITAL.SCHWELLE);
        const ziel   = this.zeuge.filter(z => z.score === VECTOR_KAPITAL.SCHWELLE);
        const rename = this.zeuge.filter(z => z.score <  VECTOR_KAPITAL.SCHWELLE);
        return {
            WIN:    win.map(z => z.name),
            ZIEL:   ziel.map(z => z.name),
            RENAME: rename.map(z => z.name),
            quote:  this.zeuge.length
                ? (win.length / this.zeuge.length * 100).toFixed(1) + "% WIN"
                : "—"
        };
    }
}

window.VECTOR_KAPITAL = new VECTOR_KAPITAL();
