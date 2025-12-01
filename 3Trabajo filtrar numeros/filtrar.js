const numeros = [2, 15, 8, 25, 10, 5, 30];


const filtrarMayoresQueDiez = (arrayDeNumeros) => {
  return arrayDeNumeros.filter(numero => numero > 10);
};

const resultado = filtrarMayoresQueDiez(numeros);
console.log("Números originales:", numeros);
console.log("Números mayores a 10:", resultado);
