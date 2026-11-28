// Desenvolvedor: VORAX-CODE
class Jogo {
    #tela;
    #placar;
    #cobra;
    #maca;
    #trilha;
    #telaInicial;
    #emExecucao;
    #naTelaInicial;

    constructor() {
        this.#tela = tela;
        this.#placar = placar;
        this.#cobra = cobra;
        this.#maca = new Maca();
        this.#trilha = new TrilhaSonora();
        this.#emExecucao = false;
        this.#naTelaInicial = true;

        this.#tela.desenhar();
        this.#placar.desenhar(this.#cobra.vida);

        const elementoCanvas =
            typeof canvasElemento !== "undefined"
                ? canvasElemento
                : typeof canvas !== "undefined"
                ? canvas
                : document.querySelector("canvas");

        const alturaPlacar = this.#placar.altura || this.#placar.height || this.#tela.y || 60;
        const larguraCampo = this.#tela.largura || this.#tela.width || this.#placar.largura || 800;
        const alturaCampo = this.#tela.altura || this.#tela.height || 400;

        this.#telaInicial = new TelaInicial(
            elementoCanvas,
            larguraCampo,
            alturaCampo,
            alturaPlacar,
            () => {
                this.#naTelaInicial = false;
                this.iniciar();
            }
        );

        this.#configurarControles();
    }

    iniciar() {
        if (!this.#emExecucao) {
            this.#emExecucao = true;
            this.#executarCiclo();
        }
    }

    #executarCiclo = () => {
        this.#tela.desenhar();
        this.#cobra.desenhar();
        this.#placar.desenhar(this.#cobra.vida);
        this.#maca.desenhar();

        this.#cobra.mover();

        if (this.#maca.teveColisao(this.#cobra)) {
            this.#trilha.tocar("cobraComeu");
            this.#placar.pontuacao += 10;
            this.#cobra.crescer();
            this.#maca = new Maca();
        }

        if (this.#cobra.vida > 0) {
            requestAnimationFrame(this.#executarCiclo);
        } else {
            this.#emExecucao = false;
            this.#trilha.tocar("fimJogo");
            this.#placar.nomeJogo = "FIM DE JOGO (  ENTER P/ REINICIAR  )";
            this.#placar.desenhar(0);
        }
    };

    #reiniciarPartida() {
        this.#cobra.reiniciar();
        this.#placar.reiniciar();
        this.#maca = new Maca();
        this.iniciar();
    }

    #configurarControles() {
        document.addEventListener("keydown", (evento) => {
            const tecla = evento.key.toLowerCase();

            if (this.#naTelaInicial) {
                if (tecla === "enter") {
                    this.#telaInicial.iniciarJogo();
                }
                return;
            }

            // Suporte ao teclado numérico (6, 2, 8, 4), Setas Direcionais e WASD
            if (tecla === "6" || tecla === "arrowright" || tecla === "d") {
                this.#cobra.direcao = "direita";
            }
            if (tecla === "2" || tecla === "arrowdown" || tecla === "s") {
                this.#cobra.direcao = "baixo";
            }
            if (tecla === "8" || tecla === "arrowup" || tecla === "w") {
                this.#cobra.direcao = "cima";
            }
            if (tecla === "4" || tecla === "arrowleft" || tecla === "a") {
                this.#cobra.direcao = "esquerda";
            }

            // Reinicia o jogo após Game Over
            if (!this.#emExecucao && (tecla === "enter" || tecla === " ")) {
                this.#reiniciarPartida();
            }
        });
    }
}

const jogo = new Jogo();
