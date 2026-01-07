function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  if (!peso || !altura || altura <= 0) {
    document.getElementById("resultado").innerText = "Por favor, insira valores válidos.";
    document.getElementById("classificacao").innerText = "";
    document.getElementById("progress-bar").style.width = "0%";
    return;
  }

  const imc = peso / (altura * altura);
  document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);

  let classificacao = "";
  let cor = "";
  let largura = 0;

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
    cor = "#3498db"; // azul
    largura = 25;
  } else if (imc >= 18.5 && imc < 24.9) {
    classificacao = "Peso normal";
    cor = "#2ecc71"; // verde
    largura = 50;
  } else if (imc >= 25 && imc < 29.9) {
    classificacao = "Sobrepeso";
    cor = "#f1c40f"; // amarelo
    largura = 70;
  } else if (imc >= 30 && imc < 34.9) {
    classificacao = "Obesidade grau I";
    cor = "#e67e22"; // laranja
    largura = 85;
  } else if (imc >= 35 && imc < 39.9) {
    classificacao = "Obesidade grau II";
    cor = "#e74c3c"; // vermelho
    largura = 95;
  } else {
    classificacao = "Obesidade grau III";
    cor = "#8e44ad"; // roxo
    largura = 100;
  }

  document.getElementById("classificacao").innerText = "Classificação: " + classificacao;

  const progressBar = document.getElementById("progress-bar");
  progressBar.style.width = largura + "%";
  progressBar.style.background = cor;
}
