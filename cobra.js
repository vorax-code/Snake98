// Desenvolvedor: VORAX-CODE
class Cobra extends ObjetoJogo {
    #x;
    #y;
    #tamanho;
    #direcao;
    #corpo;
    #vida;

    constructor() {
        super();
        this.#tamanho = 20;
        this.reiniciar();
    }

    get x() { return this.#x; }
    get y() { return this.#y; }
    get tamanho() { return this.#tamanho; }
    get direcao() { return this.#direcao; }
    
    set direcao(novaDirecao) {
        const opostas = {
            direita: "esquerda",
            esquerda: "direita",
            cima: "baixo",
            baixo: "cima"
        };
        if (opostas[this.#direcao] !== novaDirecao) {
            this.#direcao = novaDirecao;
        }
    }

    get vida() { return this.#vida; }
    get corpo() { return this.#corpo; }

    reiniciar() {
        this.#x = 200;
        this.#y = 200;
        this.#direcao = "direita";
        this.#vida = 3;
        this.#corpo = [
            { x: 200, y: 200 },
            { x: 180, y: 200 },
            { x: 160, y: 200 }
        ];
    }

    crescer() {
        const ultimo = this.#corpo[this.#corpo.length - 1];
        this.#corpo.push({ x: ultimo.x, y: ultimo.y });
    }

    mover() {
        const velocidade = 4; // Velocidade padrão do seu motor de jogo
        if (this.#direcao === "direita") this.#x += velocidade;
        if (this.#direcao === "esquerda") this.#x -= velocidade;
        if (this.#direcao === "cima") this.#y -= velocidade;
        if (this.#direcao === "baixo") this.#y += velocidade;

        this.#corpo.unshift({ x: this.#x, y: this.#y });
        this.#corpo.pop();

        // Colisão com as bordas do campo (800x400, considerando o placar de 60px)
        if (this.#x < 0 || this.#x + this.#tamanho > 800 || this.#y < 60 || this.#y + this.#tamanho > 460) {
            this.#vida--;
            if (this.#vida > 0) {
                this.#x = 200;
                this.#y = 200;
                this.#direcao = "direita";
                this.#corpo = this.#corpo.map((_, i) => ({ x: 200 - i * 4, y: 200 }));
            }
        }
    }

    #obterPaletaPorVida() {
        if (this.#vida === 3) {
            return {
                primaria: "#0f172a",
                secundaria: "#334155",
                brilho: "#64748b",
                olho: "#10b981" // Naja preta com olhos verde-esmeralda
            };
        }
        if (this.#vida === 2) {
            return {
                primaria: "#9a3412",
                secundaria: "#ea580c",
                brilho: "#fdba74",
                olho: "#fef08a" // Laranja alerta (2 vidas)
            };
        }
        return {
            primaria: "#7f1d1d",
            secundaria: "#dc2626",
            brilho: "#fca5a5",
            olho: "#ffffff" // Vermelho crítico (1 vida)
        };
    }

    desenhar() {
        const ctx = typeof canvasCtx !== "undefined" ? canvasCtx : document.querySelector("canvas").getContext("2d");
        const paleta = this.#obterPaletaPorVida();
        const t = this.#tamanho;

        ctx.save();

        // 1. Renderização dos anéis do corpo da cobra com efeito 3D e escamas
        for (let i = this.#corpo.length - 1; i >= 1; i--) {
            const segmento = this.#corpo[i];
            const proporcao = 1 - (i / (this.#corpo.length + 4)) * 0.45;
            const raio = (t / 2) * proporcao;
            const cx = segmento.x + t / 2;
            const cy = segmento.y + t / 2;

            // Sombra do segmento
            ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
            ctx.beginPath();
            ctx.arc(cx + 2, cy + 3, raio, 0, Math.PI * 2);
            ctx.fill();

            // Gradiente metálico do corpo
            const grad = ctx.createRadialGradient(cx - raio * 0.3, cy - raio * 0.3, raio * 0.1, cx, cy, raio);
            grad.addColorStop(0, paleta.brilho);
            grad.addColorStop(0.45, paleta.secundaria);
            grad.addColorStop(1, paleta.primaria);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, raio, 0, Math.PI * 2);
            ctx.fill();

            // Detalhe de textura dorsal em anéis alternados
            if (i % 2 === 0) {
                ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(cx, cy, raio * 0.55, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        // 2. Renderização da cabeça detalhada da Naja com rotação baseada na direção
        const cabeca = this.#corpo[0];
        const centroX = cabeca.x + t / 2;
        const centroY = cabeca.y + t / 2;

        ctx.translate(centroX, centroY);
        const angulos = {
            direita: 0,
            baixo: Math.PI / 2,
            esquerda: Math.PI,
            cima: -Math.PI / 2
        };
        ctx.rotate(angulos[this.#direcao] || 0);

        // Língua bifurcada vermelha oscilante
        const oscilar = Math.sin(performance.now() / 90) * 2;
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(t * 0.45, 0);
        ctx.lineTo(t * 0.85 + oscilar, 0);
        ctx.lineTo(t * 1.05 + oscilar, -3);
        ctx.moveTo(t * 0.85 + oscilar, 0);
        ctx.lineTo(t * 1.05 + oscilar, 3);
        ctx.stroke();

        // Capuz aberto da Naja
        ctx.fillStyle = paleta.primaria;
        ctx.beginPath();
        ctx.ellipse(-2, 0, t * 0.55, t * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = paleta.brilho;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Cabeça triangular superior
        const gradCabeca = ctx.createLinearGradient(-t * 0.5, -t * 0.5, t * 0.6, t * 0.5);
        gradCabeca.addColorStop(0, paleta.secundaria);
        gradCabeca.addColorStop(0.5, paleta.brilho);
        gradCabeca.addColorStop(1, paleta.primaria);

        ctx.fillStyle = gradCabeca;
        ctx.beginPath();
        ctx.moveTo(t * 0.65, 0);
        ctx.lineTo(-t * 0.35, -t * 0.52);
        ctx.lineTo(-t * 0.52, 0);
        ctx.lineTo(-t * 0.35, t * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#020617";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Placas da coroa da cabeça
        ctx.fillStyle = paleta.primaria;
        ctx.beginPath();
        ctx.moveTo(t * 0.25, 0);
        ctx.lineTo(-t * 0.1, -t * 0.22);
        ctx.lineTo(-t * 0.3, 0);
        ctx.lineTo(-t * 0.1, t * 0.22);
        ctx.closePath();
        ctx.fill();

        // Olhos brilhantes da Naja
        ctx.fillStyle = paleta.olho;
        ctx.shadowColor = paleta.olho;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.ellipse(t * 0.18, -t * 0.26, 3.2, 2, -0.3, 0, Math.PI * 2);
        ctx.ellipse(t * 0.18, t * 0.26, 3.2, 2, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Pupilas verticais
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#020617";
        ctx.fillRect(t * 0.16, -t * 0.31, 1.4, 3.2);
        ctx.fillRect(t * 0.16, t * 0.21, 1.4, 3.2);

        ctx.restore();
    }
}
