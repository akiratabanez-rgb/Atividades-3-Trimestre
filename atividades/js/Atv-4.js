

class Conta {

    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(valor) {

        if (valor > 0) {
            this.saldo = this.saldo + valor;
            console.log("Deposito realizado com sucesso!");
        } else {
            console.log("O valor do deposito deve ser maior que zero!");
        }
    }

    mostrarSaldo() {
        console.log("Titular: " + this.titular);
        console.log("Saldo atual: R$ " + this.saldo);
    }
}

let conta1 = new Conta("Ana", 500);

conta1.mostrarSaldo();

conta1.depositar(200);

conta1.mostrarSaldo();

conta1.depositar(-50);
