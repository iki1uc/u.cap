class RUN8 {
    start(){
        const respo = VECTOR_RESPO.load(ALL.respo, GAM.respo);  // 1
        const ring27 = VECTOR.build27(respo);                    // 2
        const ring81 = VECTOR81.build();                         // 3
        VECTOR_RENDER.render27(ring27);                          // 4
        VECTOR_RENDER.render81(ring81);                          // 5
        return { ring27, ring81 };                               // 6
    }
}
window.RUN8 = new RUN8();
