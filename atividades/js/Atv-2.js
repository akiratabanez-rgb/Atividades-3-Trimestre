

class Produto {

    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    mostrarTotal() {
        let total = this.preco * this.quantidade;
        console.log("Produto: " + this.nome);
        console.log("Preco: R$ " + this.preco);
        console.log("Quantidade: " + this.quantidade);
        console.log("Valor total: R$ " + total);
    }
}

let produto1 = new Produto("Camiseta", 50, 10);

produto1.mostrarTotal();
