// ATV-11 - Classe Produto com preco e quantidade privados

class Produto {
    #preco;
    #quantidade;

    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.#preco = preco >= 0 ? preco : 0;
        this.#quantidade = quantidade >= 0 ? quantidade : 0;
    }

    // Consulta o preco
    consultarPreco() {
        return this.#preco;
    }

    // Altera o preco somente se for maior ou igual a zero
    alterarPreco(novoPreco) {
        if (novoPreco >= 0) {
            this.#preco = novoPreco;
            console.log("Preco alterado com sucesso!");
        } else {
            console.log("O preco nao pode ser negativo!");
        }
    }

    // Consulta a quantidade
    consultarQuantidade() {
        return this.#quantidade;
    }

    // Altera a quantidade somente se for maior ou igual a zero
    alterarQuantidade(novaQuantidade) {
        if (novaQuantidade >= 0) {
            this.#quantidade = novaQuantidade;
            console.log("Quantidade alterada com sucesso!");
        } else {
            console.log("A quantidade nao pode ser negativa!");
        }
    }

    mostrarDados() {
        console.log("Nome: " + this.nome);
        console.log("Preco: R$ " + this.consultarPreco());
        console.log("Quantidade: " + this.consultarQuantidade());
    }
}

// Criacao do objeto e testes
let produto1 = new Produto("Camiseta", 50, 10);

produto1.mostrarDados();

console.log("Preco consultado: R$ " + produto1.consultarPreco());
console.log("Quantidade consultada: " + produto1.consultarQuantidade());

produto1.alterarPreco(60);
produto1.alterarQuantidade(15);
produto1.mostrarDados();

// Testes de valores invalidos
produto1.alterarPreco(-10);
produto1.alterarQuantidade(-3);
produto1.mostrarDados();
