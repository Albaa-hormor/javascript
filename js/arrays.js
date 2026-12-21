/*let estudiantes = ["Ana", "Carlos", "María", "Pablo", "Lucía"];
let numeros = [10,20,30,40,50];
let datos = ["Ana", 25, true];
let vacío = [];
console.log(estudiantes[0]);
estudiantes[1] = "Jose";
console.log(estudiantes[1]);
for (let i =0; i< estudiantes.length; i++){
    console.log(estudiantes[i]);
}
estudiantes.push("Estrella");
estudiantes.unshift("Alba");
console.log(estudiantes[0]);
console.log(estudiantes[6]);
estudiantes.sort();
console.log(estudiantes);

let texto = "Ana, Carlos, María";
let nombres = texto.split("-");
console.log(nombres);

EJERCICIO 1: 

let colores = ["Azul", "Blanco", "Verde", "Amarillo", "Rojo"];
console.log(colores[0]);
console.log(colores[4]);
colores.unshift("Naranja");
colores.push("Rosa");
colores.splice(1,1);
console.log(colores);
colores.splice(2,1,"Dorado");
console.log(colores);
console.table(colores);*/

let personas=Number(prompt("Cuántas personas quieres registrar: "));
let participantes=[];
for (let i=1; i<=personas; i++) {
participantes.push(prompt("Nombre de la persona: "));
}
participantes.sort();
console.log("Participantes: ")
for (let i=0; i<=participantes.length-1; i++){
    console.log(`${i}, - ${participantes[i]}`);
}
console.log(`Personas registradas: ${participantes.length}`);