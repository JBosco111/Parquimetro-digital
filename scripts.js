class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcular() {
        if (this.valor < 1) {
            return {
                mensagem: "Valor insuficiente",
                tempo: 0,
                troco: this.valor
            };
        }

        if (this.valor >= 3) {
            return {
                mensagem: "Tempo máximo atingido",
                tempo: 120,
                troco: this.valor - 3
            };
        }

        if (this.valor >= 1.75) {
            return {
                mensagem: "Tempo calculado",
                tempo: 60,
                troco: this.valor - 1.75
            };
        }

        return {
            mensagem: "Tempo calculado",
            tempo: 30,
            troco: this.valor - 1
        };
    }
}

function calcularTempo() {
    const valor = parseFloat(document.getElementById("valor").value);
    const resposta = document.getElementById("resposta");
    const som = document.getElementById("somClique");

    som.play();

    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcular();

    resposta.classList.remove("sucesso", "erro");

    if (resultado.tempo === 0) {
        resposta.textContent = resultado.mensagem;
        resposta.classList.add("erro");
    } else {
        resposta.textContent = `
Tempo: ${resultado.tempo} min | Troco: R$ ${resultado.troco.toFixed(2)}
        `;
        resposta.classList.add("sucesso");
    }

    // animação de "pulse"
    resposta.style.transform = "scale(1.1)";
    setTimeout(() => {
        resposta.style.transform = "scale(1)";
    }, 200);
}