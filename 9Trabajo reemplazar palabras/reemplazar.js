const reemplazarPalabra = (texto, palabraVieja, palabraNueva) => {
  
  const expresionRegular = new RegExp(palabraVieja, 'g');//sepa que es regexp profe lo vi en un video 
  return texto.replace(expresionRegular, palabraNueva);
};

const textoOriginal = "Si el profe me desaprueba lloro";
const palabraAntigua = "desaprueba";
const palabraModerna = "aprueba";

const textoModificado = reemplazarPalabra(textoOriginal, palabraAntigua, palabraModerna);

console.log("Texto Original: " + textoOriginal);
console.log("Texto Modificado: " + textoModificado); 
