function calcularImc() {

let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value;

//Formula Imc

const imc = peso / (altura * altura);

document.getElementById("resultado").textContent = "O seu IMC é: " + imc;

}

