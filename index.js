// pido datos al usuario

let nombre = prompt("Ingresa tu nombre: ");
let cantidadProductos = Number(prompt("Ingresa la cantidad de productos: "));
let montoTotal = Number(prompt("Ingresa el monto total: "));


// traigo los archivos de envio, descuento, vip

import { calcularEnvio } from "./envio.js";
import { calcularDescuento } from "./descuento.js";
import { esVIP } from "./vip.js";


// ejecuto las funciones

let envio = calcularEnvio(cantidadProductos);
let descuento = calcularDescuento(montoTotal);
let vip = esVIP(cantidadProductos, montoTotal);


// muestro los resultados

console.log(`Hola ${nombre}`);
console.log(envio);
console.log(descuento);
console.log(vip);
