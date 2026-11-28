// Desenvolvedor: VORAX-CODE
class TrilhaSonora {
    #sons;

    constructor() {
        this.#sons = {
            cobraComeu: new Audio("comida.mp3"),
            fimJogo: new Audio("gameover.mp3")
        };
    }

    tocar(nomeEvento) {
        const audio = this.#sons[nomeEvento];
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
        }
    }
}