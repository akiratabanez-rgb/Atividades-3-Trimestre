

class ContaBancaria {

    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
        this.extrato = [];

        
        this.limiteSaqueDia = 1000;
        this.totalSacadoHoje = 0;

        this.extrato.push("Saldo inicial: R$ " + saldo);
    }

    depositar(valor) {

        if (valor > 0) {
            this.saldo = this.saldo + valor;
            this.extrato.push("Deposito: + R$ " + valor);
            console.log("Deposito realizado com sucesso!");
        } else {
            console.log("O valor do deposito deve ser maior que zero!");
        }
    }

    sacar(valor) {

        if (valor <= 0) {
            console.log("O valor do saque deve ser maior que zero!");
        } else if (valor > this.saldo) {
            console.log("Saldo insuficiente!");
        } else if (this.totalSacadoHoje + valor > this.limiteSaqueDia) {
            console.log("Limite diario de saque excedido!");
        } else {
            this.saldo = this.saldo - valor;
            this.totalSacadoHoje = this.totalSacadoHoje + valor;
            this.extrato.push("Saque: - R$ " + valor);
            console.log("Saque realizado com sucesso!");
        }
    }

    mostrarExtrato() {

        console.log("Extrato de " + this.titular + ":");

        for (let i = 0; i < this.extrato.length; i++) {
            console.log(this.extrato[i]);
        }

        console.log("Saldo atual: R$ " + this.saldo);
        console.log("Total sacado hoje: R$ " + this.totalSacadoHoje);
        console.log("Limite diario: R$ " + this.limiteSaqueDia);
    }
}

let conta1 = new ContaBancaria("Ana", 1500);

conta1.mostrarExtrato();


conta1.depositar(300);
conta1.sacar(500);
conta1.sacar(700);


conta1.sacar(500);  
conta1.sacar(-100);
conta1.depositar(-50); 
conta1.sacar(2000); 

conta1.mostrarExtrato();
