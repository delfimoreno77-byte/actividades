const contarVocales = (texto) => {

  const vocales = "aeiouAEIOU";
  let contador = 0;

  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i])) {
      contador++;
    }
  }

  return contador;
};

const miTexto = "Hola Mundo profe aprobame digo texto prueba";
const cantidadVocales = contarVocales(miTexto);

console.log("El texto contiene " + cantidadVocales + " vocales."); 