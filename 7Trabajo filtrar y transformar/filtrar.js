const filtrarYMayusculas = (palabras) => {
  const palabrasFiltradas = palabras.filter(palabra => palabra.length > 4);
  
  const palabrasEnMayusculas = palabrasFiltradas.map(palabra => palabra.toUpperCase());
  return palabrasEnMayusculas;
};

const misPalabras = ["casa", "pelota", "sol", "computadora", "libro"];
const resultadoFiltro = filtrarYMayusculas(misPalabras);

console.log("Palabras filtradas y en mayúsculas: " + resultadoFiltro.join); 