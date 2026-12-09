/*let texto = "JavaScript";

console.log(texto.lenght);
console.log(texto.charAt(0));
console.log(texto[texto.length -1]);

let texto = "Aprendiendo JavaScript";

console.log(texto.indexOf("JavaScript"));
console.log(texto.indexOf("Python"));
console.log(texto.includes("Java"));
console.log(texto.includes("Python"));
console.log(texto.endsWith("Script"));

let saludo = "Hola Hola Hola"

console.log(texto.indexOf("Hola"));
console.log(texto.lastIndexOf("Hola"));
console.log(texto.includes("Hola"));
console.log(texto.toLowerCase().includes("JavaScript"));

let texto = "JavaScript";

console.log(texto.slice(0,4));

console.log(texto.slice(4));

Ejercicio 1

let texto = ("Hola Mundo");

console.log("Ejemplo de resultado: ");
console.log("Frase: " + texto);
console.log("Número de caracteres: "  + texto.length);
console.log("Mayúsculas: " + texto.toUpperCase());
console.log("Minúsculas: " + texto.toLowerCase());
console.log("Primer Carácter: " + texto.charAt(0));
console.log("Último Carácter: " + texto[texto.length-1]);

Ejercicio 2

let nombre = prompt("Dime tu nombre: ");
let apellidos = prompt("Dime tus apellidos: ");
let localidad = prompt("Dime tu localidad: ");

console.log("Tu nombre es: " + nombre.trim().toUpperCase());
console.log("Tu nombre es: " + apellidos.trim().toUpperCase());
console.log("Tu nombre es: " + localidad.trim().toUpperCase());

Ejercicio 3

let nombre = prompt("Dime tu nombre: ");
let apellido1 = prompt("Dime tu primer apellido: ");
let apellido2 = prompt("Dime tu segundo apellido: ");

console.log("Nombre:" + nombre);
console.log("Apellido: " + apellido1);
console.log("Apellido: " + apellido2);

console.log("Iniciales:" + nombre.trim().charAt(0).toUpperCase(0) +"." + apellido1.trim().charAt(0).toUpperCase(0) + "." + apellido2.trim().charAt(0).toUpperCase(0) + ".");

Ejercicio 4

let nombre = prompt("Dime tu nombre: ");
let apellido1 = prompt("Dime tu primer apellido: ");

console.log("Tu usuario es: " + nombre.trim().substring(0, 3).toLowerCase(3).slice() + apellido1.trim().substring(0, 3).toLowerCase(3).slice() )

*/

let frase = prompt("Dime una frase: ");
let palabra = prompt("Dime que palabra quieres buscar dentre de ella: ");

console.log(frase.includes(palabra));
console.log(frase.startsWith(palabra));
console.log(frase.endsWith(palabra));






