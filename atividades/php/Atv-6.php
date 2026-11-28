<?php


$nomes = [
    "Joao",
    "Maria",
    "Pedro",
    "Ana",
    "Carlos",
    "Julia",
    "Lucas",
    "Mariana"
];

$idades = [17, 20, 15, 25, 30, 18, 16, 22];

$maiorIdade = $idades[0];
$nomeMaisVelho = $nomes[0];

$maiores = 0;


for ($i = 0; $i < count($nomes); $i++) {

    echo "Nome: " . $nomes[$i] . "<br>";
    echo "Idade: " . $idades[$i] . " anos<br><br>";

    if ($idades[$i] > $maiorIdade) {
        $maiorIdade = $idades[$i];
        $nomeMaisVelho = $nomes[$i];
    }

    if ($idades[$i] >= 18) {
        $maiores++;
    }
}


echo "Pessoa mais velha: " . $nomeMaisVelho . "<br>";
echo "Idade: " . $maiorIdade . " anos<br>";
echo "Pessoas com 18 anos ou mais: " . $maiores;

?>
