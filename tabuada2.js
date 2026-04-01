// Número base da tabuada (pode ser alterado)
let numero = 5;

// Contador que começa em 1
let i = 1;

// Enquanto i for menor ou igual a 10, o bloco será executado
while (i <= 10) {

  // Imprime no console a multiplicação no formato:
  // 5 x 1 = 5
  console.log(numero + " x " + i + " = " + numero * i);

  // Incrementa o contador para evitar loop infinito
  i++;
}