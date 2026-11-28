// ATV-10 - Classe Pessoa com idade privada

class Pessoa {
    #idade;

    constructor(nome, idade) {
        this.nome = nome;
        this.#idade = idade > 0 ? idade : 1;
    }

    // Consulta a idade privada
    consultarIdade() {
        return this.#idade;
    }

    // Altera a idade somente se for maior que zero
    alterarIdade(novaIdade) {
        if (novaIdade > 0) {
            this.#idade = novaIdade;
            console.log("Idade alterada com sucesso!");
        } else {
            console.log("A idade deve ser maior que zero!");
        }
    }

    mostrarDados() {
        console.log("Nome: " + this.nome);
        console.log("Idade: " + this.consultarIdade());
    }
}

// Criacao do objeto e testes
let pessoa1 = new Pessoa("Ana", 20);

pessoa1.mostrarDados();

console.log("Idade consultada: " + pessoa1.consultarIdade());

pessoa1.alterarIdade(25);
pessoa1.mostrarDados();

// Teste de valores invalidos
pessoa1.alterarIdade(0);
pessoa1.alterarIdade(-5);
pessoa1.mostrarDados();
