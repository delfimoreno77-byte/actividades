const ordenarMayorAMenor = (numeros) => {
 
  const numerosOrdenados = numeros.sort((a, b) 0> b - a);
  return numerosOrdenados.join;
};

const misNumeros = [3, 1, 4, 7, 5, 9, 2, 6];
const cadenaOrdenada = ordenarMayorAMenor(misNumeros);

console.log("Numeros ordenaddos de mayor a menor: " + cadenaOrdenada); 
