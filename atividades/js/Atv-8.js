// ATV-8 - Encapsulamento e heranca

class Automovel {
    #chassi;

    constructor(chassi, topSpeed, nome) {
        this.#chassi = chassi;
        this.topSpeed = topSpeed;
        this.nome = nome;
    }

    // Consulta o numero privado do chassi
    consultarChassi() {
        return this.#chassi;
    }

    // Altera o chassi somente se o novo valor for valido
    alterarChassi(novoChassi) {
        if (novoChassi !== "" && novoChassi !== null && novoChassi !== undefined) {
            this.#chassi = novoChassi;
            console.log("Numero do chassi alterado com sucesso!");
        } else {
            console.log("O numero do chassi nao pode ficar vazio!");
        }
    }

    mostrarDados() {
        console.log("Nome: " + this.nome);
        console.log("Chassi: " + this.consultarChassi());
        console.log("Velocidade maxima: " + this.topSpeed + " km/h");
    }
}

// Classe Carro herda os dados e metodos de Automovel
class Carro extends Automovel {
    constructor(chassi, topSpeed, nome, quantidadePortas) {
        super(chassi, topSpeed, nome);
        this.quantidadePortas = quantidadePortas;
    }

    mostrarDados() {
        super.mostrarDados();
        console.log("Quantidade de portas: " + this.quantidadePortas);
    }
}

// Criacao de dois objetos
let automovel1 = new Automovel("ABC123", 180, "Automovel comum");
let carro1 = new Carro("XYZ789", 200, "Carro esportivo", 2);

// Testes do primeiro objeto
console.log("----- Automovel -----");
automovel1.mostrarDados();
console.log("Chassi consultado: " + automovel1.consultarChassi());
automovel1.alterarChassi("DEF456");
automovel1.mostrarDados();

// Testes do segundo objeto e dos metodos herdados
console.log("----- Carro -----");
carro1.mostrarDados();
console.log("Chassi consultado: " + carro1.consultarChassi());
carro1.alterarChassi("JKL321");
carro1.mostrarDados();
carro1.alterarChassi("");
