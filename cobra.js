// Desenvolvedor: VORAX-CODE
class Cobra extends ObjetoJogo {
    #cor;
    #direcao;
    #vida;
    #comprimento;
    #corpo;

    constructor() {
        super([10, 400, 260]);
        this.#cor = "Black";
        this.#direcao = "direita";
        this.#vida = 3;
        this.#comprimento = 1;
        this.#corpo = [{ x: this.x, y: this.y }];
    }

    get vida() {
        return this.#vida;
    }

    get direcao() {
        return this.#direcao;
    }

    set direcao(novaDirecao) {
        // Impede inversão direta de 180 graus
        const opostas = {
            direita: "esquerda",
            esquerda: "direita",
            cima: "baixo",
            baixo: "cima"
        };
        if (opostas[novaDirecao] !== this.#direcao) {
            this.#direcao = novaDirecao;
        }
    }

    desenhar() {
        canvasCtx.fillStyle = this.#cor;
        for (const segmento of this.#corpo) {
            canvasCtx.fillRect(segmento.x, segmento.y, this.tamanho, this.tamanho);
        }
    }

    mover() {
        if (this.#direcao === "direita") this.x++;
        if (this.#direcao === "esquerda") this.x--;
        if (this.#direcao === "cima") this.y--;
        if (this.#direcao === "baixo") this.y++;

        // Atualiza os segmentos do corpo conforme o comprimento atual
        this.#corpo.unshift({ x: this.x, y: this.y });
        while (this.#corpo.length > this.#comprimento) {
            this.#corpo.pop();
        }

        // Colisão com as bordas da área verde
        const limiteSuperior = placar.altura;
        const limiteInferior = placar.altura + tela.altura - this.tamanho;
        const limiteDireito = tela.largura - this.tamanho;

        if (this.x < 0 || this.x > limiteDireito || this.y < limiteSuperior || this.y > limiteInferior) {
            this.morrer();
            return;
        }

        // Colisão com o próprio corpo (ignora os segmentos imediatos do pescoço)
        for (let i = 22; i < this.#corpo.length; i++) {
            const seg = this.#corpo[i];
            if (this.x < seg.x + this.tamanho &&
                this.x + this.tamanho > seg.x &&
                this.y < seg.y + this.tamanho &&
                this.y + this.tamanho > seg.y) {
                this.morrer();
                return;
            }
        }
    }

    crescer(incremento = 15) {
        this.#comprimento += incremento;
    }

    morrer() {
        this.#vida--;
        if (this.#vida === 2) this.#cor = "orange";
        if (this.#vida === 1) this.#cor = "red";

        this.x = 400;
        this.y = 260;
        this.#direcao = "direita";
        this.#comprimento = 1;
        this.#corpo = [{ x: this.x, y: this.y }];
    }

    reiniciar() {
        this.#vida = 3;
        this.#cor = "Black";
        this.x = 400;
        this.y = 260;
        this.#direcao = "direita";
        this.#comprimento = 1;
        this.#corpo = [{ x: this.x, y: this.y }];
    }
}

const cobra = new Cobra();
