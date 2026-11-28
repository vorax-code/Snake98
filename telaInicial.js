// Desenvolvedor: VORAX-CODE
class TelaInicial {
    #canvas;
    #largura;
    #altura;
    #alturaPlacar;
    #aoIniciar;
    #elementoTela;

    constructor(canvas, largura, altura, alturaPlacar, aoIniciar) {
        this.#canvas = canvas;
        this.#largura = largura;
        this.#altura = altura;
        this.#alturaPlacar = alturaPlacar;
        this.#aoIniciar = aoIniciar;
        this.#elementoTela = null;
        this.#criarInterface();
        window.addEventListener("resize", () => this.atualizarPosicao());
    }

    #criarInterface() {
        const container = document.createElement("div");
        container.id = "telaInicial";

        Object.assign(container.style, {
            position: "absolute",
            backgroundColor: "#07120c",
            backgroundImage: "url('fundoInicio.jpg')",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: "18px",
            zIndex: "10",
            fontFamily: "'Segoe UI', Arial, Helvetica, sans-serif",
            boxSizing: "border-box",
            userSelect: "none",
            overflow: "hidden"
        });

        // Botão interativo posicionado sobre a base da arte
        const botaoJogar = document.createElement("button");
        botaoJogar.textContent = "JOGAR";
        Object.assign(botaoJogar.style, {
            background: "linear-gradient(180deg, #3b423c 0%, #1c211d 100%)",
            color: "#f8fafc",
            border: "2px solid #eab308",
            borderRadius: "28px",
            padding: "8px 54px",
            fontSize: "18px",
            fontWeight: "900",
            letterSpacing: "2px",
            cursor: "pointer",
            boxShadow: "0 0 18px rgba(234, 179, 8, 0.55), inset 0 1px 2px rgba(255, 255, 255, 0.35)",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.9)",
            transition: "transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease"
        });

        botaoJogar.addEventListener("mouseenter", () => {
            botaoJogar.style.transform = "scale(1.06)";
            botaoJogar.style.filter = "brightness(1.15)";
            botaoJogar.style.boxShadow = "0 0 26px rgba(250, 204, 21, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.5)";
        });

        botaoJogar.addEventListener("mouseleave", () => {
            botaoJogar.style.transform = "scale(1)";
            botaoJogar.style.filter = "brightness(1)";
            botaoJogar.style.boxShadow = "0 0 18px rgba(234, 179, 8, 0.55), inset 0 1px 2px rgba(255, 255, 255, 0.35)";
        });

        botaoJogar.addEventListener("click", () => this.iniciarJogo());

        container.appendChild(botaoJogar);
        document.body.appendChild(container);

        this.#elementoTela = container;
        this.atualizarPosicao();
    }

    atualizarPosicao() {
        if (!this.#elementoTela || !this.#canvas) return;
        const retangulo = this.#canvas.getBoundingClientRect();
        Object.assign(this.#elementoTela.style, {
            left: `${retangulo.left + window.scrollX}px`,
            top: `${retangulo.top + window.scrollY + this.#alturaPlacar}px`,
            width: `${this.#largura}px`,
            height: `${this.#altura}px`
        });
    }

    ocultar() {
        if (this.#elementoTela) {
            this.#elementoTela.style.display = "none";
        }
    }

    iniciarJogo() {
        this.ocultar();
        if (typeof this.#aoIniciar === "function") {
            this.#aoIniciar();
        }
    }
}
