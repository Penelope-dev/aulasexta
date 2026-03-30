// 01

// const prompt = require("prompt-sync")();

// let num = Number(prompt("digite um numero e veja sua tabuada: "));

// let tabuada = [];

// for (let i = 1; i <= 10; i++) {
//   let resultado = num * i;

//   tabuada.push(num + " x " + i + " = " + resultado);
// }

// console.log(tabuada);

// ---------------------------------------------------------------------------

// 02

// let num = [{ numero: 7 }, { numero: 6 }, { numero: 4 }, { numero: 9 }];

// for (let i = 0; i < num.length; i++) {
//   if (num[i].numero % 2 === 0) {
//     console.log("esses numeros são pares: " + num[i].numero);
//   }
// }

// ---------------------------------------------------------------------------

// 03

// const nomes = [{ nome: "Valeria"}, {nome: "Valter"}, {nome: "Davi"}, {nome: "Pietra" }];

// let letra = "V";

// for (let i = 0; i < nomes.length; i++) {
//   if (nomes[i].nome.startsWith(letra)) {
//     console.log("Nomes com a letra V: " + nomes[i].nome);
//   }
// }

// ---------------------------------------------------------------------------

// 04

// let pares = [];

// for (let i = 10; i < 50; i++){
//     if(i % 2 === 0){
//         pares.push(i)
//     }
// }
// console.log(pares)

// ---------------------------------------------------------------------------

// 05

// let recuperacao = [];

// let medias = [{ nota: 6 }, { nota: 9 }, { nota: 10 }, { nota: 3 }];

// for (let i = 0; i < medias.length; i++) {
//   if (medias[i].nota < 5) {
//     console.log("Recuperação: " + medias[i].nota);

//     recuperacao.push(medias[i].nota);
//   }
// }

// ---------------------------------------------------------------------------

// 06

// let notas = [
//   { nota: 2 },
//   { nota: 7 },
//   { nota: 3 },
//   { nota: 8 },
//   { nota: 10 },
//   { nota: 4 },
// ];

// let maior = notas[0].nota;

// for (let i = 1; i < notas.length; i++) {
//   if (notas[i].nota > maior) {
//     maior = notas[i].nota;
//   }
// }
// console.log(maior)