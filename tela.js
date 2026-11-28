// Desenvolvedor: VORAX-CODE
class Tela {
    #largura;
    #altura;
    #cor;

    constructor(largura = 800, altura = 400, cor = "green") {
        this.#largura = largura;
        this.#altura = altura;
        this.#cor = cor;
    }

    get largura() {
        return this.#largura;
    }

    get altura() {
        return this.#altura;
    }

    desenhar() {
        canvasCtx.fillStyle = this.#cor;
        canvasCtx.fillRect(0, placar.altura, this.#largura, this.#altura);
    }
}

const tela = new Tela();