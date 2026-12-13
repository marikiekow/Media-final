function calcular() {
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);
    let nota4 = Number(document.getElementById("nota4").value);
    let nota5 = Number(document.getElementById("nota5").value);
     let notas = [nota1, nota2, nota3, nota4, nota5];

if (notas.some(nota => nota < 0 || nota > 10)) {
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "Digite notas de 0 a 10.";
    resultado.style.color = "black";

    return;
    }

    let media = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;
    let resultado = document.getElementById("resultado");

    if (media >= 6) {
        resultado.innerHTML = `Média: ${media} - APROVADO`;
    } else {
        resultado.innerHTML = `Média: ${media} - REPROVADO`;
    }
    resultado.style.color = "black";
}
