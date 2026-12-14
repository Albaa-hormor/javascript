/*
Ejercicio 3

let numero = Number(prompt("Dime un número: "));

if (numero % 2 == 0) {
console.log("Es par");
}
if (numero % 2 !== 0){
console.log("Es impar");
}
console.log (
    `Numero introducido: ${numero}
    `);

Ejercicio 4

let aleatorio = Math.floor(Math.random()*5)+1;
console.log(`numero secreto: ${aleatorio}`);
let numero = Number(prompt("Intenta adivinar el número del 1 al 5: "));

if (numero == aleatorio) {
console.log("Es igual");
}
if (numero != aleatorio) {
console.log("No es igual");
}

Ejercicio 5

let contrasena = prompt("Dime una contraseña: ");
let contrasena2 = prompt("Repite la contraseña: ");

if (contrasena === contrasena2) {
    console.log("Acceso concedido");
}
    
ELSE

Ejemplo 1

let edad =Number(prompt("Dime tu edad: "));

if (edad >=18) {
    alert ("Eres mayor de edad");
} else {
    alert ("Eres menor de edad");
}
console.log("Fin del programa");

Ejemplo 2

let continuar = confirm("¿Deseas continuar?");
if (continuar){
    alert("Has decidido continuar");
} else {
    alert("Has cancelado la operación");
}

Ejemplo 3

let nota = prompt("Dime tu nota: ");
if (nota >=5) {
    console.log("Has aprobado");
} else {
    console.log("Has suspendido");
}

Ejemplo 4

let edad = Number(prompt("Dime tu edad:"));
let precioEntrada;
if (edad < 12) {
    precioEntrada = 5;
} else {
    precioEntrada = 10;
}
alert (`El precio de la entrada es ${precioEntrada}€`);

Ejercicio 1

let asistentes = Number(prompt("Cuantas personas se encuentran en el interior: "));
let plazas = 80-asistentes;

if (asistentes >= 80) {
    alert("El aforo está completo");
} else {
    alert("Quedan " + plazas + " personas para completar aforo");
}

let nombre = prompt("Dime el nombre de usuario");
let contrasena = prompt("Dime la contraseña");
const CONTRASENA2 = 123456;

if (contrasena == CONTRASENA2) {
    alert ("Acceso concedido");
    alert (`Bienvenida ${nombre}`);
} else {
    alert ("Acceso no autorizado");
}

Ejercicio 3

let jugador = prompt("Dime el nombre del jugador:");
let aleatoriojugador = Math.floor(Math.random()*6) +1;
let aleatorioordenador = Math.floor(Math.random()*6) +1;
alert (`El numero de jugador es  ${aleatoriojugador} y el numero de ordenador ${aleatorioordenador}`);

if (aleatoriojugador > aleatorioordenador) {
    alert ("Has ganado");
}
else {
    alert ("Has perdido");
}
}

VARIOS IF ANIDADOS
EJEMPLO 1

let nota = Number(prompt("Introduce la nota: "));


if (nota<5) {
    alert ("Suspenso");
} else if (nota < 6) {
    alert ("Suficiente");
} else if (nota < 7) {
    alert ("Bien");
} else if (nota < 9) {
    alert ("Notable")
}else {
    alert("Sobresaliente");
}

EJEMPLO 2

let puntos = 1500;
if (puntos >=1000) {
    console.log("Nivel oro");
} else if (puntos >= 500) {
    console.log("Nivel plata");
} else if (puntos >= 100) {
    console.log("Nivel bronce");
} else {
    alert ("Sin nivel");
}

Ejercicio 1

let numero = Number(prompt("Dime un número: "));

if (numero > 0) {
    alert ("Es positivo");
} else if (numero == 0) {
    alert ("Es cero");
} else {
    alert ("Es negativo");
}

Ejercicio 2

let nombre = prompt("Dime el nombre: ");
let edad = Number(prompt("Dime la edad: "));
if (edad < 12) {
    alert ("Infancia");
} else if (edad <=17){
    alert ("Adolescencia");
} else if (edad <=64) {
    alert ("Edad adulta");
} else {
    alert ("Persona mayor");
}
alert ("tu nombre es " + nombre + " tu edad es " + edad);
*/

let usuario = prompt("Elige entre piedra, papel o tijera: ").trim().toLowerCase();
let ordenador = Math.floor(Math.random()*3) +1;
let eleccionOrdenador;


if (ordenador == 1){
    eleccionOrdenador="piedra";
} else if (ordenador == 2) {
    eleccionOrdenador="papel";
} else {
    eleccionOrdenador="tijera";
}

