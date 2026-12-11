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


let frase = prompt("Dime una frase: ");
let palabra = prompt("Dime que palabra quieres buscar dentre de ella: ");

console.log(frase.includes(palabra));
console.log(frase.startsWith(palabra));
console.log(frase.endsWith(palabra));


Ejercicio 5

let tarjeta = prompt("Dime el número de tarjeta de 16 dígitos");
let numerosecreto = "************"+tarjeta.substring(12);

console.log("El número de tarjeta es: " + numerosecreto);

Ejercicio 6

let producto = prompt("Dime un producto: ");
let categoria = prompt("Dime la categoría: ");

console.log("categoria: " + categoria.substring(0,3).toUpperCase());
console.log("producto: " + producto.substring(0,3).toUpperCase());

let n1 = Math.floor(Math.random()*10);
let n2 = Math.floor(Math.random()*10);
let n3 = Math.floor(Math.random()*10);
let n4 = Math.floor(Math.random()*10);

console.log(categoria+"-" + producto + "-" + n1+n2+n3+n4);


let nombre = "Ana";
let edad = 25;

console.log(`Hola, me llamo ${nombre} y tengo ${edad} anos`);

Ejercicio 7

let nombre = prompt("Nombre de la persona destinataria: ").trim();
let tipoflor = prompt("Tipo de flor: ").trim();
let precio = Number(prompt("Dime el precio de cada flor: "));
let numero = Number(prompt("Dime el número de flores: "));
const ENVOLTORIO=2.5
let preciofinal = (precio*numero+ENVOLTORIO);

console.log(`
    =================================
            PEDIDO FLORES
    =================================
    Para: ${nombre.toUpperCase()}
    Tipo de flor: ${tipoflor.charAt(0).toUpperCase()+tipoflor.substring(1).toLowerCase()}
    Numero de flores: ${numero}
    Precio por flor: ${precio}€
    Envoltorio ${ENVOLTORIO}€
    ----------------------------------
    Total del pedido ${(numero*precio+ENVOLTORIO).toFixed(2)}€`);

    let nombre = prompt("Nombre de la persona: ");
    let titulo = prompt("Dime el título del libro: ");
    let autor = prompt("Dime el nombre del autor: ");
    let paginas = prompt("Dime el número de páginas: ");
    let codigo = nombre.trim().substring(0, 3).toUpperCase()+"-"+titulo.trim().substring(0, 3).toUpperCase()+"-"+Math.floor(Math.random()*10)+Math.floor(Math.random()*10)+Math.floor(Math.random()*10);
    let duracion = 7;
    let leer = paginas/duracion;

   
    console.log(`============PRÉSTAMO==================)
        Lector: ${nombre}
        Titulo: ${titulo}
        Autor: ${autor}
        Número de páginas: ${paginas}
        Tu código de préstamo es: ${codigo}
        Duración: ${duracion}
        Páginas diarias: ${leer}
        `)
        
    console.log(`Tu código de préstamo es:${(nombre.trim().substring(0, 3).toUpperCase())}-${(titulo.trim().substring(0, 3).toUpperCase())}-${Math.floor(Math.random()*10)}${Math.floor(Math.random()*10)}${Math.floor(Math.random()*10)}`);



let respuesta =confirm("¿Deseas continuar?");

console.log(respuesta);
console.log(typeof respuesta);*/

let nombre =prompt("Introduce tu nombre");
let suscripcion = confirm("Deseas recibir informacion");

console.log(typeof suscripcion);