import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
let palo = Math.floor(Math.random() * 4) + 1;
let numero = Math.floor(Math.random() * 13);

console.log("Palo:", palo);
console.log("Número:", numero);
};

const palos = [
  { clase: "spade", simbolo: "♠" },
  { clase: "club", simbolo: "♣" },
  { clase: "heart", simbolo: "♥" },
  { clase: "diamond", simbolo: "♦" }
];

// Valores de cartas
const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

// Elementos
const carta = document.getElementById("carta");
const btn = document.getElementById("btn");

function generarCarta() {
  let palo = palos[Math.floor(Math.random() * palos.length)];
  let valor = valores[Math.floor(Math.random() * valores.length)];
  
  carta.className = "card " + palo.clase; // reset + nueva clase
  carta.textContent = valor + " " + palo.simbolo;
}

btn.addEventListener("click", generarCarta);

generarCarta();
