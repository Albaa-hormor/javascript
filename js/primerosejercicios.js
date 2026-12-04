/* Ejercicio 1: pregunta al usuario nombre y apellidos y carga por pantalla
let nombre = prompt("Introduce tu nombre");
let apellidos = prompt("Introduce tus apellidos");
console.log("Bienvenido, " + nombre + " " + apellidos);

Ejercicio 2: pregunta al usuario nombre, apellidos, edad, localidad y profesión y muestra
por pantalla en distintas variables

let nombre = prompt("Introduce tu nombre");
let apellidos = prompt("Introduce tus apellidos");
let edad = Number(prompt("Introduce tu edad"));
let localidad = prompt("Introduce tu localidad");
let profesion = prompt("Introduce tu profesión");

console.info("--- FICHA PERSONAL ---")
console.log("nombre: " + nombre);
console.log("apellidos: " + apellidos);
console.log("edad: " + edad);
console.log("localidad: " + localidad);
console.log("profesión: " + profesion);
console.info("------------------------");


Ejercicio 3; Crea una variable con nombre y edad y te diga tu nombre, tu edad y la edad de tu proximo cumple
let nombre = prompt("Introduce tu nombre");
let edad = Number(prompt("Introduce tu edad"));

console.log(nombre + "actualmente tienes " + edad + "años");
//let cumple = edad + 1;
console.log("En tu proximo cumpleaños tendrás " + (edad+1) + " años");


Ejercicio 4: Calculadora: Crea dos variables para introducir dos números y haga la suma, resta, multiplicación y división
let numero1 = Number(prompt("Introduce el primer numero"));
let numero2 = Number(prompt("Introduce el segundo numero"));

let suma = numero1 + numero2;
console.log("La suma es " + suma );
let resta = numero1 - numero2;
console.log("La resta es " + resta);
let multiplicacion = numero1 * numero2;
console.log("La multiplicacion es " + multiplicacion);
let division = numero1 / numero2;
console.log("La división es " + division);

Ejercicio 5: Introduce la base y la altura de un rectángulo y solicita que te haga el área y el perímetro

let base = Number(prompt("Introduce la base del rectángulo"));
let altura = Number(prompt("Introduce la altura del rectángulo"));

let area = base * altura;
let perimetro = 2 * (base + altura);

console.info("====Rectángulo====");
console.log("Base: " + base + " cm");
console.log("Altura: " + altura + " cm");
console.log("Área: " + area + " cm2");
console.log("Perímetro: " + perimetro + " cm");

Ejercicio 6: introduce tu nombre y tres notas al usuario y te haga la media.

let nombre = prompt("Introduce tu nombre");
let nota1 = Number(prompt("Dime tu primera nota"));
let nota2 = Number(prompt("Dime tu segunda nota"));
let nota3 = Number(prompt("Dime tu tercera nota"));

let media = (nota1+nota2+nota3) / 3;


console.log("Tu primera nota es: " + nota1);
console.log("Tu segunda nota es: " + nota2);
console.log("Tu tercera nota es: " + nota3);
console.log("Tu nombre es: " + nombre + " y tu nota media es: " + media);

Ejercicio 7: Ticket de compra. Solicita al usuario un producto, precio y cantidad y muestra
el producto solicitado, la cantidad y el importe total.

let producto = prompt("Introduce el producto");
let precio = Number(prompt("introduce el precio"));
let cantidad = Number(prompt("Introduce la cantidad"));

let total = precio * cantidad;

console.log("=======Ticket de compra=====");
console.log("Producto: " + producto);
console.log("Precio por unidad " + precio + " €");
console.log(cantidad + " unidades");
console.log("Importe total " + total + " €");

Ejercicio 8: caramelos entre la cantidad y se divide

let caramelos = Number(prompt("¿Cuántos caramelos tienes?"));
let cantidad = Number(prompt("¿Cuántas personas sois?"));

let division = caramelos % cantidad;

console.log("Se reparten " + cantidad + " caramelos" + " y sobran " + division + " caramelos");

Ejercicio 9: Teniendo en caja 200€ pide al usuario tres ventas y una devolución y
muestra el resultado

let caja = 200;
console.log("El importe de la caja " + caja);
let venta1 = Number (prompt("Dime el importe de la primera venta"));
console.log("La primera venta es: " + venta1);
console.log("Dinero en caja: " + (caja+=venta1));
let venta2 = Number (prompt("Dime el importe de la segunda venta"));
console.log("La segunda venta es: " + venta2);
console.log("Dinero en caja: " + (caja+=venta2));
let venta3 = Number (prompt("Dime el importe de la tercera venta"));
console.log("La segunda venta es: " + venta3);
console.log("Dinero en caja: " + (caja+=venta3));
let devolucion = Number(prompt("Dime el importe de la devolución"));
console.log("El importe de la devolucion es: " + devolucion);
console.log("Queda en caja " + (caja-=devolucion));*/








