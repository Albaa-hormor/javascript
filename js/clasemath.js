/*console.log(Math.PI);
console.log(Math.sqrt(25));
console.log(Math.E);

console.log(Math.pow(2, 3));
console.log(Math.pow(5, 2));
console.log(2**3);
console.log(Math.max(10,25,0,17));Dice el número mayor
console.log(Math.min(10,25,0,17)); Dice el número menor. Se pueden poner números negativos
console.log(Math.round(4.2)); Redondea
console.log(Math.floor(4.2)); Redondea para abajo
console.log(Math.trunc(4.8)); Redondea hacia abajo
console.log(Math.trunc(-4.8)); Redondea al más bajo
console.log(Math.random());
console.log(Math.random());
console.log(Math.random());

let numero = Math.floor (Math.random()*10) +1;
console.log(numero);

let dado = Math.floor(Math.random()*6) +1;
console.log(dado);

Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

let minimo = 20;
let maximo = 50;
let numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
console.log(numero);

let precio = 12.5;
console.log("Precio: " + precio.toFixed(2) + " €"); Muestra el precio con dos decimales

Ejercicio 1

let numero = Number(prompt("Dime un número decimal"));
console.log("Ejemplo de resultado: ");
console.log("El número original es " + numero);
console.log("Math.round()" + Math.round(numero));
console.log("Math.floor()" + Math.floor(numero));
console.log("Math.ceil()" + Math.ceil(numero));
console.log("Math.trunc()" + Math.trunc(numero));

let numero = Number(prompt("Dime un número positivo"));
console.log("Ejemplo de resultado: ");
console.log("Número: " + numero);
console.log("Número cuadrado: " + Math.pow(numero,2));
console.log("Número al cubo: " + Math.pow(numero,3));
console.log("La raíz cuadrada es: " + Math.sqrt(numero).toFixed(2));

Ejercicio 2

let alumno = prompt("Cual es su nombre:");
let nota1 = Number(prompt("Dime la nota 1"));
let nota2 = Number(prompt("Dime la nota 2"));
let nota3 = Number (prompt("Dime la nota 3"));
let nota4 = Number (prompt("Dime la nota 4"));
let alta = Math.max(nota1,nota2,nota3,nota4);
let baja = Math.min(nota1,nota2,nota3,nota4);

console.log("Ejemplo de resultado: ");
console.log("Alumno/a" + alumno);
console.log("Las notas son: " + nota1 + nota2 + nota3 + nota4);
console.log("Nota máxima: " + Math.max(alta));
console.log("Nota mínima: " + Math.min(baja));

console.log("Diferencia: " + (alta-baja));
let media = (nota1+nota2+nota3+nota4)/4;
console.log("Media: " +media.toFixed(2));

Ejercicio 3

let ciudad1 = Number(prompt("Dime la temperatura de Córdoba: "));
let ciudad2 = Number(prompt("Dime la temperatura de Granada: "));


console.log("Ejemplo de resultado: ");
console.log("La temperatura de Córdoba es: " + ciudad1);
console.log("La temperatura de Granada es: " + ciudad2);
console.log("La diferencia es:" + Math.abs(ciudad1-ciudad2));

let numero1 = Math.floor(Math.random()*6)+1;
let numero2 = Math.floor(Math.random()*6)+1;
let numero3 = Math.floor(Math.random()*6)+1;

console.log("Ejemplo de resultados");
console.log("Primer dado: " + numero1);
console.log("Segundo dado: " + numero2);
console.log("Tercer dado: " + numero3);

console.log("Puntuación total: " +(numero1+numero2+numero3));
console.log("Valor Máximo: " + Math.max(numero1,numero2,numero3));
console.log("Valor Mínimo: " + Math.min(numero1,numero2,numero3));

Ejercicio 4: pide al usuario dos número y tiene que estar comprendidos los tres números entre los indicados

let numero1 = Number(prompt("Dime un número entero alto"));
let numero2 = Number(prompt("Dime otro número entero bajo"));

let num1 = Math.floor(Math.random() * (numero1 - numero2 + 1)) + numero2;
let num2 = Math.floor(Math.random() * (numero1 - numero2 + 1)) + numero2;
let num3 = Math.floor(Math.random() * (numero1 - numero2 + 1)) + numero2;

console.log ("Ejemplo de resultado");
console.log("Primer número: " + num1);
console.log("Segundo número: " + num2);
console.log("Tercer número: " + num3);

Ejercicio 5: Hay 50 plazas en un autobus, solicita el número de personas, buses necesarios,
plazas disponibles y plazas libres.

let personas = Number(prompt("Dime el número de personas que asistirá a la excursión"));
let plazas = 50;
let autobuses = Math.ceil(personas / plazas);
let plazatotal = (autobuses * plazas);
let plazaslibres = (plazatotal - personas);

console.log("Ejemplo de resultado");
console.log("Personas: " + personas);
console.log("Autobuses necesarios: " + autobuses);
console.log("Plazas disponibles: " + plazatotal);
console.log("Plazas libres: " + plazaslibres);

Ejercicio 6: Calcula los minutos y las horas de los segundos que introduzca el usuario.


let segundos = Number(prompt("Dime una cantidad de segundos enteros no negativos:"));

let minutos = Math.floor(segundos / 60);
let segundosrestantes = segundos%60;
let horas = Math.floor(minutos / 60);
let minutosrestantes = minutos%60;

console.log("Horas: "+ horas);
console.log("Minutos: " + minutosrestantes);
console.log("Segundos: " + segundosrestantes);*/





