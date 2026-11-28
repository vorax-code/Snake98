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
            background: "linear-gradient(180deg, #6ee02c 0%, #58c71e 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            zIndex: "10",
            fontFamily: "Arial, Helvetica, sans-serif",
            boxSizing: "border-box",
            userSelect: "none"
        });

        const figuraCobra = document.createElement("div");
        figuraCobra.innerHTML = `
            <svg width="120" height="120" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path d="M55 155 C30 155, 25 125, 65 120 L135 115 C165 112, 165 142, 130 145 L75 150 C50 152, 55 175, 95 175 L145 172"
                      fill="none" stroke="#3b9e14" stroke-width="26" stroke-linecap="round"/>
                <path d="M55 155 C30 155, 25 125, 65 120 L135 115 C165 112, 165 142, 130 145 L75 150 C50 152, 55 175, 95 175 L145 172"
                      fill="none" stroke="#8be83b" stroke-width="18" stroke-linecap="round"/>
                <path d="M95 120 C85 95, 90 65, 115 55"
                      fill="none" stroke="#3b9e14" stroke-width="28" stroke-linecap="round"/>
                <path d="M95 120 C85 95, 90 65, 115 55"
                      fill="none" stroke="#8be83b" stroke-width="20" stroke-linecap="round"/>
                <ellipse cx="122" cy="52" rx="28" ry="22" fill="#7ce02b" stroke="#3b9e14" stroke-width="4"/>
                <path d="M148 56 Q165 55 175 46 M165 55 Q173 62 178 60"
                      fill="none" stroke="#e63946" stroke-width="4" stroke-linecap="round"/>
                <circle cx="114" cy="38" r="9" fill="#ffffff" stroke="#3b9e14" stroke-width="3"/>
                <circle cx="131" cy="39" r="9" fill="#ffffff" stroke="#3b9e14" stroke-width="3"/>
                <circle cx="116" cy="38" r="4" fill="#1d1d1d"/>
                <circle cx="133" cy="39" r="4" fill="#1d1d1d"/>
            </svg>
        `;

        const titulo = document.createElement("h1");
        titulo.innerHTML = "Jogo da<br>Cobra";
        Object.assign(titulo.style, {
            color: "#ffffff",
            fontSize: "32px",
            lineHeight: "1.05",
            fontWeight: "900",
            textAlign: "center",
            textShadow: "0 3px 0 #267312, 0 -2px 0 #267312, 2px 0 0 #267312, -2px 0 0 #267312",
            margin: "0"
        });

        const botaoJogar = document.createElement("button");
        botaoJogar.textContent = "Jogar";
        Object.assign(botaoJogar.style, {
            backgroundColor: "#ffffff",
            color: "#225c14",
            border: "2px solid #d8f3dc",
            borderRadius: "25px",
            padding: "8px 42px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            transition: "transform 0.1s ease"
        });

        botaoJogar.addEventListener("mouseenter", () => {
            botaoJogar.style.transform = "scale(1.05)";
        });
        botaoJogar.addEventListener("mouseleave", () => {
            botaoJogar.style.transform = "scale(1)";
        });
        botaoJogar.addEventListener("click", () => this.iniciarJogo());

        container.appendChild(figuraCobra);
        container.appendChild(titulo);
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
