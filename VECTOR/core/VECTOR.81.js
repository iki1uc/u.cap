"use strict";

class VECTOR81 {
    build(){
        const out = [];
        const gammas = [];          // ZEUGE: sammelt, was gamma liefert

        for(let r=0; r<9; r++){
            const row = [];
            for(let c=0; c<9; c++){
                const g = GAM.gamma();       // genau wie vorher: pro Zelle
                gammas.push(g);
                row.push({
                    pos: r*9+c,
                    qi:   VECTOR.qi(r,c),
                    iqq:  VECTOR.iqq(r,c),
                    octa: VECTOR.octa(r,c),
                    gamma: g
                });
            }
            out.push(row);
        }

        // ZEUGE: sagt ehrlich, ob gamma pro Zelle variiert.
        const einzig = new Set(gammas.map(String));
        this.zeuge = {
            zellen: gammas.length,              // 81
            verschiedenenGamma: einzig.size,    // 1 = alle gleich, 81 = alle anders
            ersteWerte: gammas.slice(0, 5)
        };

        return out;
    }

    // ZEUGE liest nur, führt nichts aus.
    bericht(){
        if (!this.zeuge) return "noch kein build() gelaufen";
        const z = this.zeuge;
        if (z.verschiedenenGamma === 1) {
            return "gamma ist für ALLE 81 Zellen gleich (" + z.ersteWerte[0] +
                   "). 81 Aufrufe, 1 Ergebnis → 80 zu viel.";
        }
        return "gamma variiert: " + z.verschiedenenGamma + " verschiedene Werte " +
               "in " + z.zellen + " Zellen. Erste 5: " + z.ersteWerte.join(", ");
    }
}

window.VECTOR81 = new VECTOR81();
