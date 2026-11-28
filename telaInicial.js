// Programador: VORAX-CODE
// Disciplina: MDCOO - IFRJ Campus São João de Meriti
// Classe responsável pela tela inicial (menu) antes do início da partida

class TelaInicial {
    constructor(canvas, alturaPlacar, aoIniciar) {
        this.canvas = canvas;
        this.alturaPlacar = alturaPlacar;
        this.aoIniciar = aoIniciar;
        this.elementoTela = null;
        this.criarInterface();
    }

    criarInterface() {
        const container = document.createElement("div");
        container.id = "telaInicial";

        Object.assign(container.style, {
            position: "absolute",
            left: `${this.canvas.offsetLeft}px`,
            top: `${this.canvas.offsetTop + this.alturaPlacar}px`,
            width: `${this.canvas.width}px`,
            height: `${this.canvas.height - this.alturaPlacar}px`,
            backgroundColor: "#65d428",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            zIndex: "10",
            fontFamily: "Arial, Helvetica, sans-serif",
            boxSizing: "border-box"
        });

        const titulo = document.createElement("h1");
        titulo.textContent = "Jogo da Cobra";
        Object.assign(titulo.style, {
            color: "#ffffff",
            fontSize: "38px",
            fontWeight: "900",
            textAlign: "center",
            textShadow: "0 4px 0 #1f6e10, 0 0 10px rgba(0, 0, 0, 0.25)",
            margin: "0"
        });

        const botaoJogar = document.createElement("button");
        botaoJogar.textContent = "Jogar";
        Object.assign(botaoJogar.style, {
            backgroundColor: "#ffffff",
            color: "#1b4d12",
            border: "none",
            borderRadius: "24px",
            padding: "10px 42px",
            fontSize: "20px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.25)"
        });

        botaoJogar.addEventListener("click", () => this.iniciarJogo());

        container.appendChild(titulo);
        container.appendChild(botaoJogar);
        document.body.appendChild(container);
        this.elementoTela = container;
    }

    exibir() {
        if (this.elementoTela) {
            this.elementoTela.style.display = "flex";
        }
    }

    ocultar() {
        if (this.elementoTela) {
            this.elementoTela.style.display = "none";
        }
    }

    iniciarJogo() {
        this.ocultar();
        if (typeof this.aoIniciar === "function") {
            this.aoIniciar();
        }
    }
}