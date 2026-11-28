<?php



function analisarNumeros($numeros) {

    $maior = $numeros[0];
    $menor = $numeros[0];
    $pares = 0;
    $impares = 0;

   
    for ($i = 0; $i < count($numeros); $i++) {

        if ($numeros[$i] > $maior) {
            $maior = $numeros[$i];
        }

        if ($numeros[$i] < $menor) {
            $menor = $numeros[$i];
        }

        if ($numeros[$i] % 2 == 0) {
            $pares++;
        } else {
            $impares++;
        }
    }

   
    echo "Numeros informados: ";

    for ($i = 0; $i < count($numeros); $i++) {
        echo $numeros[$i] . " ";
    }

    echo "<br>";
    echo "Maior numero: " . $maior . "<br>";
    echo "Menor numero: " . $menor . "<br>";
    echo "Quantidade de numeros pares: " . $pares . "<br>";
    echo "Quantidade de numeros impares: " . $impares . "<br>";
}


$numeros = [12, 7, 25, 4, 18];

analisarNumeros($numeros);

?>
