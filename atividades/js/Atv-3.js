

class Pessoa {

    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log("Ola! Meu nome e " + this.nome + " e tenho " + this.idade + " anos.");
    }
}

let pessoa1 = new Pessoa("Mariana", 18);

pessoa1.apresentar();
