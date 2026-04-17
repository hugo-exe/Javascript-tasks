const prompt = require('prompt-sync')();

let n1 = Number(prompt("Digite a primeira nota: "));
let n2 = Number(prompt("Digite a segunda nota: "));
let n3 = Number(prompt("Digite a terceira nota: "));

let media = (n1 + n2 + n3) / 3;

if (isNaN(media)) {
    console.log("Número inválido");
} else if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 5 && media < 7) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}