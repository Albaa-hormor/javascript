/*Ejercicio 4: Crea una contraseña constante y solicita al usuario una contraseña.
Cuando las contraseñas no coincidan solicitar volver a intentarlo, en caso contrario
diga acceso autorizado.    

const PASS = "contraseña";
let passUsuario = prompt("Introduce la contraseña: ");

while (passUsuario !== PASS && passUsuario !== "FIN") {
  alert("Contraseña incorrecta. Vuelve a intentarlo");
  passUsuario = prompt(
    "Introduce la contraseña de nuevo, o escribe Fin para terminar",
  );
}
if (passUsuario == "FIN") {
  alert("Ha cancelado el acceso");
} else {
  alert("Acceso Autorizado");
}


OTRA FORMA DE HACERLO

const PASS = "contraseña";
let passUsuario = prompt("Introduce la contraseña: ");
let contador=2;

while (passUsuario !== PASS && contador>0) {

  alert("Contraseña incorrecta. Vuelve a intentarlo. Quedan " + contador + " intentos");
  passUsuario = prompt("Introduce la contraseña de nuevo ");
  contador--;
}
if(passUsuario==PASS){
    alert("Acceso autorizado");
} else {
    alert("Agotaste los intentos");
}


let nombre = prompt("Dime tu nombre: ");

let calificaciones = Number(prompt("Introduce cuantas calificaciones desea escribir: "));
let nota;
let sumatorio=0;
let posicion=1;

while (posicion<=calificaciones) {
    nota=Number(prompt("Introduce la nota"));
    alert(`Nota ${posicion}: ${nota}`);
    sumatorio+=nota;
    posicion++;



}
let media = sumatorio/calificaciones;
prompt(`la nota media es ${media.toFixed(2)}`);

document.getElementById("nombrehtml").innerHTML=`<strong>${nombre}</strong>`;
document.getElementById("nota").textContent="Tengo" + calificaciones + "notas";
document.getElementById("media").textContent=media.toFixed(2);

DO/WHILE

EJEMPLO 1

let numero=1;

do{
    console.log(numero);
    numero++;
} while (numero<=5);

EJEMPLO 2

let numero=10;
do {
console.log(numero);
numero++;
} while (numero<=5);


let edad;
do {
    edad = Number(prompt("Introduce una edad entre 1 y 120"));
    if (isNaN(edad) || edad < 1 || edad > 120); {
        alert("La edad inroducida no es válida");
    }
} while (isNaN(edad) || edad < 1 || edad > 120);
alert (`Tu edad es ${edad} años`);


let opcion;
do{
    opcion = Number(prompt(`
        1.Nueva partidad
        2.Configuración
        3.Ayuda
        0. Salir

        Selecciona una opción;`));
    
    switch (opcion) {
        case 1:
            alert("Has seleccionado nueva partida");
            break;
        case 2:
            alert("Has seleccionado configuración");
            break;
        case 3:
            alert("Has seleccionado Ayuda");
            break;
        case 0:
            alert("Hasta pronto");
            break;
        default:
            alert("Opción incorrecta");
    }
} while (opcion!==0);
 
EJERCICIO 1

let contrasena;
do {
contrasena=prompt("Introduce una contraseña de 8 caracteres");
if (contrasena !==null && contrasena.length>8) {
    alert("Bienvenido");
}
} while (contrasena!==null && contrasena.length<8);
if (contrasena === null ) {
    alert("No ha introducido ningún valor");
}*/

let moneda;
let suma=0;

do {
    moneda=Math.floor(Math.random()*2);
    suma+=1;
    if (moneda===0){
        console.log(`Salida del lanzamiento ${suma}: Cara`);
    }
    else {
        console.log(`Salida del lanzamiento ${suma}: Cruz`);
    }
} while(moneda!=1);
