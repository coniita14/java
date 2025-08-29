// ejercicio 1
let nombre;
console.log(nombre);

//ejercicio 2
let numero1;
let numero2;

numero1 = 120;
numero2 = 120;

let suma = numero1 + numero2;
console.log("la suma es: ", numero1 + numero2);

//ejercicio 3
let esVerdadero = true;

console.log(esVerdadero);

//ejercicio 4
let miVariable = true;

console.log("Antes:", miVariable);

miVariable = !miVariable;

console.log("Después:", miVariable);

//ejercicio 5

let numero = 42;
let texto = "HOLISSSSS";
let booleano = true;
let indefinida;
let nula = null;
let objeto = { nombre: "Coni", edad: 17 };

console.log("numero:", numero, "=> tipo:", typeof numero);
console.log("texto:", texto, "=> tipo:", typeof texto);
console.log("booleano:", booleano, "=> tipo:", typeof booleano);
console.log("indefinida:", indefinida, "=> tipo:", typeof indefinida);
console.log("nula:", nula, "=> tipo:", typeof nula);
console.log("objeto:", objeto, "=> tipo:", typeof objeto);

//ejercicio 6
let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

if (num1 > num2) {
  alert("El número mayor es: " + num1);
} else if (num2 > num1) {
  alert("El número mayor es: " + num2);
} else {
  alert("Ambos números son iguales");
}

//ejercicio 7
let edad = parseInt(prompt("Ingrese su edad:"));

if (edad >= 18) {
  alert("Eres mayor de edad");
} else {
  alert("Eres menor de edad");
}

//ejercicio 8
let dia = prompt("Ingrese un día de la semana:").toLowerCase();

if (
  dia === "lunes" ||
  dia === "martes" ||
  dia === "miércoles" ||
  dia === "miercoles" ||
  dia === "jueves" ||
  dia === "viernes"
) {
  alert("Es un día laboral");
} else if (dia === "sábado" || dia === "sabado" || dia === "domingo") {
  alert("Es fin de semana");
} else {
  alert("El día ingresado no es válido");
}

//ejercicio 9

let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

let operador = prompt("Ingrese un operador (+, -, *, /):");

let resultado;

if (operador === "+") {
  resultado = num1 + num2;
  alert("El resultado es: " + resultado);
} else if (operador === "-") {
  resultado = num1 - num2;
  alert("El resultado es: " + resultado);
} else if (operador === "*") {
  resultado = num1 * num2;
  alert("El resultado es: " + resultado);
} else if (operador === "/") {
  if (num2 !== 0) {
    resultado = num1 / num2;
    alert("El resultado es: " + resultado);
  } else {
    alert("Error: No se puede dividir entre 0");
  }
} else {
  alert("Operador no válido");
}

//ejercicio 10
function saludar() {
  console.log("Hola, mundo");
}
saludar();

//ejercicio 11
function suma(a, b) {
  return a + b;
}

console.log(suma(3, 5));

//ejercicio 12
function saludoPersonalizado(nombre) {
  return `¡Hola, ${nombre}!`;
}
console.log(saludoPersonalizado("Coni"));

//ejercicio 13
const sumaFlecha = (a, b) => a + b;
console.log(sumaFlecha(3, 5));

const saludoFlecha = (nombre) => `¡Hola, ${nombre}!`;
console.log(saludoFlecha("Coni"));

//ejercicio 14
const frutas = ["Manzana", "Banana", "Naranja", "Uva", "Pera"];
console.log(frutas);

//ejercicio 15
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

//ejercicio 16
const numeros = [2, 4, 6, 8, 10];
let suma = 0;

for (let i = 0; i < numeros.length; i++) {
  suma += numeros[i];
}
console.log("Suma total:", suma);

//ejercicio 17
const numero = parseInt(prompt("Ingresa un número:"));
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

//ejercicio 18
let contador = 1;

while (contador <= 10) {
  console.log(contador);
  contador++;
}

//ejercicio 19
const persona = {
  nombre: "Coni",
  edad: 17,
  ciudad: "San Martin de los Andes",
};
console.log(persona);

//ejercicio 20
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);
console.log("Ciudad:", persona.ciudad);

//ejercicio 21
const personas = [
  { nombre: "Coni", edad: 17, ciudad: "Buenos Aires" },
  { nombre: "Bianca", edad: 27, ciudad: "Córdoba" },
  { nombre: "Julieta", edad: 37, ciudad: "Rosario" },
];

for (let i = 0; i < personas.length; i++) {
  console.log(personas[i].nombre);
}

//ejercicio 22
function presentarPersona(persona) {
  console.log(`Hola, soy ${persona.nombre} y tengo ${persona.edad} años`);
}
presentarPersona(persona);
