import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


const palos = [
  { clase: "spade", simbolo: "♠" },
  { clase: "club", simbolo: "♣" },
  { clase: "heart", simbolo: "♥" },
  { clase: "diamond", simbolo: "♦" }
];


const valores = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];


const carta = document.getElementById("carta");
const cornerTop = document.getElementById("cornerTop");
const cornerBottom = document.getElementById("cornerBottom");
const centerValue = document.getElementById("centerValue");
const btn = document.getElementById("btn");


function generarCarta() {
  let palo = palos[Math.floor(Math.random() * palos.length)];
  let valor = valores[Math.floor(Math.random() * valores.length)];
  
  carta.className = "card " + palo.clase;
  
  cornerTop.textContent = palo.simbolo;
  cornerBottom.textContent = palo.simbolo;
  
  centerValue.textContent = valor;
}

const widthInput = document.getElementById("widthInput");
const heightInput = document.getElementById("heightInput");
const resizeBtn = document.getElementById("resizeBtn");

function cambiarTamaño() {
  const ancho = widthInput.value;
  const alto = heightInput.value;
  carta.style.width = ancho + "px";
  carta.style.height = alto + "px";
}

btn.addEventListener("click", generarCarta);
resizeBtn.addEventListener("click", cambiarTamaño);


generarCarta();


setInterval(generarCarta, 10000);
