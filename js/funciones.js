/*
Ejercicio calculadora


let numero1;
let numero2;
let opcion;
do {
  opcion = Number(
    prompt(`Introduzca una opción:
    1. Suma
    2. Resta
    3. Multiplicar
    4. Dividir
    0. Salir`)
  );
  if (opcion > 0 && opcion < 5) {
  numero1 = Number(prompt("Dime el primer numero"));
  numero2 = Number(prompt("Dime el segundo numero"));}
  switch (opcion) {
    case 1:
      sumar(numero1, numero2);
      break;
    case 2:
      restar(numero1, numero2);
      break;
    case 3:
      multiplicar(numero1, numero2);
      break;
    case 4:
      dividir(numero1, numero2);
      break;
    case 0:
      alert("Hasta luego");
      break;
    default:
      
      alert("No has introducido un valor correcto");
  }
} while (opcion !== 0);

function sumar(a, b) {
  alert(`La suma de los números es: ${a + b}`);
}
function restar(a, b) {
  alert(`La resta de los números es: ${a - b}`);
}
function multiplicar(a, b) {
  alert(`La multiplicación de los números es: ${a * b}`);
}
function dividir(a, b) {
  if (b === 0) {
    alert(`No se puede dividir entre 0`);
  } else {
    alert(`la división de los numeros es: ${a / b}`);
  }
}*/


  function contrasena(numero) {
  const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let resultado = "Contraseña generada: ";
  let indice;

  for (let i = 0; i < numero; i++) {
    indice = Math.floor(Math.random() * caracteres.length);
    resultado += caracteres[indice];
  }

  console.log(resultado);
}
for (let j = 1; j <= 3; j++) {
  contrasena(12);
  contrasena(4);
  contrasena(2);
}





