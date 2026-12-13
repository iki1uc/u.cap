class VECTOR81 {
    build(){
        const out = [];
        for(let r=0; r<9; r++){          // 9 Zeilen
            const row = [];
            for(let c=0; c<9; c++){      // 9 Spalten
                row.push({
                    pos: r*9+c,          // 0 … 80   → 81 Positionen
                    qi:   VECTOR.qi(r,c),
                    iqq:  VECTOR.iqq(r,c),
                    octa: VECTOR.octa(r,c),
                    gamma: GAM.gamma()   // ← bei JEDER Zelle neu gerufen
                });
            }
            out.push(row);
        }
        return out;                      // 9×9 = 81 Zellen
    }
}
window.VECTOR81 = new VECTOR81();
