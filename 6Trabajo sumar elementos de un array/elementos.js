const sumarArray = (numeros) => {
  
  return numeros.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
};

const misNumeros = ([1, 2, 3, 4, 5]);
const resultadoSuma = sumarArray(misNumeros);

console.log("La suma total del array es: " + resultadoSuma); 
