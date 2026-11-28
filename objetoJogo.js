// Desenvolvedor: VORAX-CODE
class ObjetoJogo {
    #tamanho;
    #x;
    #y;

    constructor(...args) {
        // Suporta tanto passagem via array ([tam, x, y]) quanto argumentos diretos (tam, x, y)
        const parametros = Array.isArray(args[0]) ? args[0] : args;

        this.#tamanho = parametros.length >= 1 ? parametros[0] : 30;
        this.#x = parametros.length >= 2
            ? parametros[1]
            : Math.round(this.#tamanho + (tela.largura - 2 * this.#tamanho) * Math.random());
        this.#y = parametros.length >= 3
            ? parametros[2]
            : Math.round(placar.altura + (tela.altura - 2 * this.#tamanho) * Math.random());
    }

    get tamanho() {
        return this.#tamanho;
    }

    set tamanho(valor) {
        this.#tamanho = valor;
    }

    get x() {
        return this.#x;
    }

    set x(valor) {
        this.#x = valor;
    }

    get y() {
        return this.#y;
    }

    set y(valor) {
        this.#y = valor;
    }

    desenhar() {
        // Método base sobrescrito polimorficamente pelas subclasses
    }

    teveColisao(obj) {
        const distX = this.#x - obj.x;
        const distY = this.#y - obj.y;

        if (((distX >= 0 && Math.abs(distX) < obj.tamanho) ||
             (distX < 0 && Math.abs(distX) < this.#tamanho)) &&
            ((distY >= 0 && Math.abs(distY) < obj.tamanho) ||
             (distY < 0 && Math.abs(distY) < this.#tamanho))) {
            return true;
        }
        return false;
    }
}