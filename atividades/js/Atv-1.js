

class Aluno {

    constructor(nome, idade, nota) {
        this.nome = nome;
        this.idade = idade;
        this.nota = nota;
    }

    mostrarDados() {
        console.log("Nome: " + this.nome);
        console.log("Idade: " + this.idade);
        console.log("Nota: " + this.nota);
    }
}

let aluno1 = new Aluno("Ana", 16, 8);
let aluno2 = new Aluno("Lucas", 17, 9);

console.log("Dados do primeiro aluno:");
aluno1.mostrarDados();


console.log("Dados do segundo aluno:");
aluno2.mostrarDados();


let media = (aluno1.nota + aluno2.nota) / 2;
console.log("Media das notas: " + media);
