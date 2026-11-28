<?php



$nomes = [
    "Camiseta",
    "Calca",
    "Tenis",
    "Mochila"
];

$quantidades = [3, 8, 2, 10];

$precos = [50.00, 90.00, 200.00, 120.00];


function calcularValorEstoque($quantidades, $precos) {

    $valorTotal = 0;

    for ($i = 0; $i < count($quantidades); $i++) {
        $valorTotal = $valorTotal + ($quantidades[$i] * $precos[$i]);
    }

    return $valorTotal;
}


echo "PRODUTOS EM ESTOQUE<br><br>";

for ($i = 0; $i < count($nomes); $i++) {

    echo "Produto: " . $nomes[$i] . "<br>";
    echo "Quantidade: " . $quantidades[$i] . "<br>";
    echo "Preco unitario: R$ " . number_format($precos[$i], 2, ",", ".") . "<br>";
    echo "Valor em estoque: R$ " . number_format($quantidades[$i] * $precos[$i], 2, ",", ".") . "<br>";

    if ($quantidades[$i] < 5) {
        echo "Atencao: estoque baixo!<br>";
    }

    echo "<br>";
}


$valorTotal = calcularValorEstoque($quantidades, $precos);

echo "Valor total do estoque: R$ " . number_format($valorTotal, 2, ",", ".");

?>
