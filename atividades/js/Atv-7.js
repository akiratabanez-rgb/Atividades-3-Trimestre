// ATV-7 - Classe Automovel e heranca

// Classe principal
class Automovel {
    constructor(nome, marca, topSpeed) {
        this.nome = nome;
        this.marca = marca;
        this.ligado = false;
        this.topSpeed = topSpeed;
        this.velocidade = 0;
    }

    ligar() {
        this.ligado = true;
        console.log(this.nome + " ligado!");
    }

    mostrarDados() {
        console.log("Nome: " + this.nome);
        console.log("Marca: " + this.marca);
        console.log("Ligado: " + this.ligado);
        console.log("Velocidade: " + this.velocidade + " km/h");
        console.log("Velocidade maxima: " + this.topSpeed + " km/h");
    }

    acelerar() {
        if (this.ligado) {
            if (this.velocidade < this.topSpeed) {
                this.velocidade += 10;

                if (this.velocidade > this.topSpeed) {
                    this.velocidade = this.topSpeed;
                }

                console.log(this.nome + " acelerou para " + this.velocidade + " km/h.");
            } else {
                console.log("O limite de velocidade foi atingido!");
            }
        } else {
            console.log("Ligue o automovel antes de acelerar!");
        }
    }
}

// Primeira classe filha
class Carro extends Automovel {
    constructor(nome, marca, topSpeed, portas) {
        super(nome, marca, topSpeed);
        this.portas = portas;
    }

    acelerar() {
        console.log("Carro acelerando de forma gradual.");
        super.acelerar();
    }
}

// Segunda classe filha
class Moto extends Automovel {
    constructor(nome, marca, topSpeed, cilindradas) {
        super(nome, marca, topSpeed);
        this.cilindradas = cilindradas;
    }

    acelerar() {
        console.log("Moto acelerando rapidamente.");
        if (this.ligado) {
            if (this.velocidade < this.topSpeed) {
                this.velocidade += 20;

                if (this.velocidade > this.topSpeed) {
                    this.velocidade = this.topSpeed;
                }

                console.log("Velocidade da moto: " + this.velocidade + " km/h");
            } else {
                console.log("O limite de velocidade foi atingido!");
            }
        } else {
            console.log("Ligue a moto antes de acelerar!");
        }
    }
}

// Terceira classe filha
class Caminhao extends Automovel {
    constructor(nome, marca, topSpeed, capacidadeCarga) {
        super(nome, marca, topSpeed);
        this.capacidadeCarga = capacidadeCarga;
    }

    acelerar() {
        console.log("Caminhao acelerando lentamente.");
        if (this.ligado) {
            if (this.velocidade < this.topSpeed) {
                this.velocidade += 5;

                if (this.velocidade > this.topSpeed) {
                    this.velocidade = this.topSpeed;
                }

                console.log("Velocidade do caminhao: " + this.velocidade + " km/h");
            } else {
                console.log("O limite de velocidade foi atingido!");
            }
        } else {
            console.log("Ligue o caminhao antes de acelerar!");
        }
    }
}

// Testes dos objetos e metodos
let carro1 = new Carro("Civic", "Honda", 180, 4);
let moto1 = new Moto("CG 160", "Honda", 120, 160);
let caminhao1 = new Caminhao("Actros", "Mercedes-Benz", 100, "20 toneladas");

carro1.mostrarDados();
carro1.acelerar();
carro1.ligar();
carro1.acelerar();
carro1.mostrarDados();

moto1.ligar();
moto1.acelerar();
moto1.mostrarDados();

caminhao1.ligar();
caminhao1.acelerar();
caminhao1.mostrarDados();
