

class Retangulo {

    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea() {

        let area = this.largura * this.altura;

        console.log("Area do retangulo: " + area);
    }

    calcularPerimetro() {

        let perimetro = 2 * (this.largura + this.altura);

        console.log("Perimetro do retangulo: " + perimetro);
    }
}

let retangulo1 = new Retangulo(5, 3);

retangulo1.calcularArea();
retangulo1.calcularPerimetro();
