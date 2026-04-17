const prompt = require('prompt-sync')();

let nome = prompt("Digite seu nome: ");
let idade = Number(prompt("Digite sua idade: "));

if (isNaN(idade)) {
    console.log("Idade inválida");
} else if (idade <= 12) {
    console.log(nome + " é criança");
} else if (idade <= 17) {
    console.log(nome + " é adolescente");
} else {
    console.log(nome + " é adulto");
}