// Desenvolvedor: VORAX-CODE
class Placar {
    #largura;
    #altura;
    #corFundo;
    #corTexto;
    #pontuacao;
    #nomeJogo;

    constructor() {
        this.#largura = 800;
        this.#altura = 60;
        this.#corFundo = "black";
        this.#corTexto = "white";
        this.#pontuacao = 0;
        this.#nomeJogo = "Snake98";
    }

    get largura() {
        return this.#largura;
    }

    get altura() {
        return this.#altura;
    }

    get pontuacao() {
        return this.#pontuacao;
    }

    set pontuacao(valor) {
        this.#pontuacao = valor;
    }

    get nomeJogo() {
        return this.#nomeJogo;
    }

    set nomeJogo(texto) {
        this.#nomeJogo = texto;
    }

    reiniciar() {
        this.#pontuacao = 0;
        this.#nomeJogo = "Snake98";
    }

    desenhar(vidas = cobra.vida) {
        canvasCtx.fillStyle = this.#corFundo;
        canvasCtx.fillRect(0, 0, this.#largura, this.#altura);

        canvasCtx.fillStyle = this.#corTexto;
        canvasCtx.font = "22px Fantasy";
        canvasCtx.textAlign = "center";
        canvasCtx.textBaseline = "middle";
        canvasCtx.fillText(this.#nomeJogo, this.#largura / 2, 24);

        canvasCtx.font = "13px Fantasy";
        canvasCtx.textAlign = "left";
        canvasCtx.textBaseline = "top";
        canvasCtx.fillText(this.#pontuacao + " pontos", 12, 38);

        canvasCtx.textAlign = "right";
        canvasCtx.fillText(vidas + " vidas", this.#largura - 12, 38);
    }
}

const placar = new Placar();