"use strict";

class VECTOR_RENDER {

    static ERWARTET = 27;      // dein Name: render27

    constructor(){
        this.list   = null;
        this.halt   = false;
        this.zeuge  = [];      // ZEUGE: liest nur, führt nichts aus
        this.zielId = "vector27";
        this.hoehe  = 40;      // px pro Zelle — dein i*40
    }

    // ---- HALT = ZIEL: blockiert, löscht nicht ----
    haltSetzen(on){ this.halt = (on === undefined) ? true : !!on; }
    isHalt(){ return this.halt; }

    // ---- item → Text, robust gegen Objekte ----
    _itemText(item){
        if (item === null || item === undefined)  return "·";
        if (typeof item !== "object")             return String(item);

        // erst was du nennst, dann was VECTOR.81 liefert
        if (item.pos   !== undefined) return String(item.pos);
        if (item.gamma !== undefined) return String(item.gamma);
        if (item.score !== undefined) return String(item.score);
        return "?";
    }

    // ---- dein Original, aber ehrlich und robust ----
    render27(list){
        if (this.halt) {
            this.zeuge.push({ aktion: "render27", blockiert: true });
            return { ok: false, grund: "HALT = ZIEL", blockiert: true };
        }

        if (!Array.isArray(list)) {
            const meldung = "list ist kein Array";
            this.zeuge.push({ aktion: "render27", ok: false, grund: meldung });
            return { ok: false, grund: meldung };
        }

        this.list = list;

        const out = document.getElementById(this.zielId);
        if (!out) {
            // NICHT abstürzen: melden, was fehlt.
            const meldung = "Ziel-Element #" + this.zielId + " fehlt im DOM";
            this.zeuge.push({ aktion: "render27", ok: false, grund: meldung, laenge: list.length });
            return { ok: false, grund: meldung, laenge: list.length };
        }

        // ---- position sicherstellen, sonst wirkt top nicht ----
        if (getComputedStyle(out).position === "static") {
            out.style.position = "relative";
        }

        out.textContent = "";   // leeren, aber per textContent

        const frag = document.createDocumentFragment();   // EINMAL anhängen

        list.forEach((item, i) => {
            const div = document.createElement("div");
            div.className = "cell";
            div.textContent = (i + 1) + " · " + this._itemText(item);  // textContent
            div.style.top = (i * this.hoehe) + "px";
            frag.appendChild(div);
        });

        out.appendChild(frag);

        const bericht = {
            aktion: "render27", ok: true,
            gerendert: list.length,
            erwartet: VECTOR_RENDER.ERWARTET,
            passt: list.length === VECTOR_RENDER.ERWARTET
        };
        this.zeuge.push(bericht);
        return bericht;
    }

    // ---- ZEUGE: was ist passiert ----
    bericht(){
        if (!this.zeuge.length) return "noch kein render27() gelaufen";
        return {
            aufrufe: this.zeuge.length,
            letzte:  this.zeuge[this.zeuge.length - 1],
            halt:    this.halt
        };
    }
}

window.VECTOR_RENDER = new VECTOR_RENDER();
