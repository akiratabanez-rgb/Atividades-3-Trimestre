<?php



$alunos = ["Joao", "Maria", "Pedro"];

$notas = [
    [8.0, 7.0, 9.0],
    [5.0, 6.0, 4.5],
    [3.0, 4.0, 2.5]
];

function calcularMedia($notasAluno) {

    $soma = 0;

    for ($i = 0; $i < count($notasAluno); $i++) {
        $soma = $soma + $notasAluno[$i];
    }

    return $soma / count($notasAluno);
}

$aprovados = 0;
$recuperacao = 0;
$reprovados = 0;


for ($i = 0; $i < count($alunos); $i++) {

    $media = calcularMedia($notas[$i]);

    echo "Aluno: " . $alunos[$i] . "<br>";
    echo "Media: " . number_format($media, 2, ",", ".") . "<br>";

    if ($media >= 6) {
        $situacao = "Aprovado";
        $aprovados++;
    } else if ($media >= 4) {
        $situacao = "Recuperacao";
        $recuperacao++;
    } else {
        $situacao = "Reprovado";
        $reprovados++;
    }

    echo "Situacao: " . $situacao . "<br><br>";
}


echo "Quantidade de aprovados: " . $aprovados . "<br>";
echo "Quantidade em recuperacao: " . $recuperacao . "<br>";
echo "Quantidade de reprovados: " . $reprovados . "<br>";

?>
