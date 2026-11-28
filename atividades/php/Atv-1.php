<?php

$nomes = [
    "Camiseta",
    "Calca",
    "Tenis",
    "Mochila",
    "Relogio"
];

$precos = [35.00, 80.00, 150.00, 220.00, 450.00];


for ($i = 0; $i < count($nomes); $i++) {

    if ($precos[$i] < 50.00) {
        $classificacao = "Barato";
    } else if ($precos[$i] <= 150.00) {
        $classificacao = "Normal";
    } else {
        $classificacao = "Caro";
    }

    echo "Produto: " . $nomes[$i] . "<br>";
    echo "Preco: R$ " . number_format($precos[$i], 2, ",", ".") . "<br>";
    echo "Classificacao: " . $classificacao . "<br><br>";
}

?>
