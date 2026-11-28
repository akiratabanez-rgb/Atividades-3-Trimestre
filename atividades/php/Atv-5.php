<?php



$vendas = [80.00, 150.00, 230.00, 45.00, 100.00, 320.00, 75.00, 110.00, 90.00, 200.00];


function calcularTotal($vendas) {

    $total = 0;

    for ($i = 0; $i < count($vendas); $i++) {
        $total = $total + $vendas[$i];
    }

    return $total;
}


function calcularMedia($vendas) {

    $total = calcularTotal($vendas);

    return $total / count($vendas);
}


function identificarMaiorMenor($vendas) {

    $maior = $vendas[0];
    $menor = $vendas[0];

    for ($i = 0; $i < count($vendas); $i++) {

        if ($vendas[$i] > $maior) {
            $maior = $vendas[$i];
        }

        if ($vendas[$i] < $menor) {
            $menor = $vendas[$i];
        }
    }

    return [$maior, $menor];
}


$quantidadeAcimaDe100 = 0;

for ($i = 0; $i < count($vendas); $i++) {

    echo "Venda " . ($i + 1) . ": R$ " . number_format($vendas[$i], 2, ",", ".") . "<br>";

    if ($vendas[$i] > 100.00) {
        $quantidadeAcimaDe100++;
    }
}


$totalVendido = calcularTotal($vendas);
$mediaVendas = calcularMedia($vendas);
$resultados = identificarMaiorMenor($vendas);

$maiorVenda = $resultados[0];
$menorVenda = $resultados[1];

echo "<br> total vendido: R$ " . number_format($totalVendido, 2, ",", ".") . "<br>";
echo "Media das vendas: R$ " . number_format($mediaVendas, 2, ",", ".") . "<br>";
echo "Maior venda: R$ " . number_format($maiorVenda, 2, ",", ".") . "<br>";
echo "Menor venda: R$ " . number_format($menorVenda, 2, ",", ".") . "<br>";
echo "Quantidade de vendas superiores a R$ 100,00: " . $quantidadeAcimaDe100;

?>
