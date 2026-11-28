// ATV-9 - Classe Usuario com senha e limite de tentativas

class Usuario {
    #senha;
    #tentativas;

    constructor(senha) {
        this.#senha = senha;
        this.#tentativas = 0;
        this.bloqueado = false;
    }

    verificarSenha(senhaInformada) {
        if (this.bloqueado) {
            console.log("Acesso bloqueado. Numero maximo de tentativas atingido.");
            return;
        }

        if (senhaInformada === this.#senha) {
            console.log("Acesso permitido!");
            this.#tentativas = 0;
        } else {
            this.#tentativas++;
            console.log("Senha incorreta! Tentativa " + this.#tentativas + " de 3.");

            if (this.#tentativas >= 3) {
                this.bloqueado = true;
                console.log("Acesso bloqueado apos tres tentativas incorretas.");
            }
        }
    }
}

// Criacao do objeto e testes
let usuario1 = new Usuario("abc123");

console.log("----- Teste com senha incorreta -----");
usuario1.verificarSenha("senhaerrada");
usuario1.verificarSenha("123456");

console.log("----- Teste com senha correta -----");
usuario1.verificarSenha("abc123");

// Novo usuario para testar o bloqueio apos tres erros
let usuario2 = new Usuario("minhasenha");

console.log("----- Teste de bloqueio -----");
usuario2.verificarSenha("erro1");
usuario2.verificarSenha("erro2");
usuario2.verificarSenha("erro3");
usuario2.verificarSenha("minhasenha");
