// Mostra un missatge a la consola quan s'executa el script
console.log("Calculadora simple");

//Variable pantalla
let pantalla = document.querySelector('#pantalla');

//variables numeros 
let buttonUno = document.querySelector('[data-valor="1"]');
let buttonDos = document.querySelector('[data-valor="2"]');
let buttonTres = document.querySelector('[data-valor="3"]');
let buttonQuatro = document.querySelector('[data-valor="4"]');
let buttonCinco = document.querySelector('[data-valor="5"]');
let buttonSeis = document.querySelector('[data-valor="6"]');
let buttonSiete = document.querySelector('[data-valor="7"]');
let buttonOcho = document.querySelector('[data-valor="8"]');
let buttonNueve = document.querySelector('[data-valor="9"]');
let buttonCero = document.querySelector('[data-valor="0"]');

//variables operadors
let buttonSuma = document.querySelector('[data-valor="+');
let buttonResta = document.querySelector('[data-valor="-');
let buttonMultiplicacio = document.querySelector('[data-valor="*"]');
let buttonDivisio = document.querySelector('[data-valor="/"]');
let buttonComa = document.querySelector('[data-valor="."]');
let buttonIgual = document.querySelector('[data-accio="="]');
let bottonClear = document.querySelector('[data-accio="clear"]')
let bottonEsborra = document.querySelector('#botoEsborra')

//Variables signes
let coma = false;
let valor1 = 0;
let valor2 = 0;
let operacions  = "";

//mostrem totes les variables
console.log (pantalla, buttonUno, buttonDos, buttonTres, buttonQuatro, buttonCinco, buttonSeis, buttonSiete, buttonOcho, buttonNueve, buttonCero);



// Quan es fa clic al botó d'igual...
buttonIgual.addEventListener("click", function () {
  
  // Guardem el contingut actual de la pantalla (ex: "3+5") dins la variable 'expresion'
  let expresion = pantalla.value;

  // Inicialitzem la variable 'operador'
  let operador;

  // Busquem quin operador conté l'expressió i el guardem
  if (expresion.includes("+")) operador = "+";
  else if (expresion.includes("-")) operador = "-";
  else if (expresion.includes("*")) operador = "*";
  else if (expresion.includes("/")) operador = "/";

  // Separem els dos valors de l'operació segons l'operador trobat
  let valores = expresion.split(operador);

  // Inicialitzem la variable resultat
  let resultado = 0;

  // Convertim els valors separats (text) a nombres decimals
  let valor1 = parseFloat(valores[0]);
  let valor2 = parseFloat(valores[1]);

  // Avaluem l'operació segons l'operador
  switch (operador) {
    case "+":
      resultado = valor1 + valor2; // Suma
      break;
    case "-":
      resultado = valor1 - valor2; // Resta
      break;
    case "*":
      resultado = valor1 * valor2; // Multiplicació
      break;
    case "/":
      // Comprovem que el divisor no sigui 0 abans de dividir
      resultado = valor2 !== 0 ? valor1 / valor2 : "Error";
      break;
  }

  // Mostrem el resultat final a la pantalla
  pantalla.value = resultado;
});



//Ensenyar numeros
buttonUno.addEventListener("click", function () {
  pantalla.value += "1"; // Afegeix "1" al valor actual de la pantalla
});

buttonDos.addEventListener("click", function(){
    pantalla.value += "2"; // Afegeix "2" al valor actual de la pantalla
});

buttonTres.addEventListener("click", function(){
    pantalla.value += "3"; // Afegeix "3" al valor actual de la pantalla
});

buttonQuatro.addEventListener("click", function(){
    pantalla.value += "4"; // Afegeix "4" al valor actual de la pantalla
});

buttonCinco.addEventListener("click", function(){
    pantalla.value += "5";// Afegeix "5" al valor actual de la pantalla
});

buttonSeis.addEventListener("click", function(){
    pantalla.value += "6"; // Afegeix "6" al valor actual de la pantalla
});

buttonSiete.addEventListener("click", function(){
    pantalla.value += "7";  // Afegeix "7" al valor actual de la pantalla
});

buttonOcho.addEventListener("click", function(){
    pantalla.value += "8";  // Afegeix "8" al valor actual de la pantalla
});

buttonNueve.addEventListener("click", function(){
    pantalla.value += "9";  // Afegeix "9" al valor actual de la pantalla
});

buttonCero.addEventListener("click", function(){
    pantalla.value += "0";  // Afegeix "0" al valor actual de la pantalla
});



// multiplicacio
buttonMultiplicacio.addEventListener("click", function () {
  pantalla.value += "*"; 
  coma = false;

});

// resta
buttonResta.addEventListener("click", function () {
  pantalla.value += "-"; 
  coma = false;

});

// divisio
buttonDivisio.addEventListener("click", function () {
  pantalla.value += "/"; 
  coma = false;

});

// suma
buttonSuma.addEventListener("click", function () {
  pantalla.value += "+"; 
  coma = false;

});

// coma
buttonComa.addEventListener("click", function (event) {
    if (coma == false){
        if (pantalla.value == ""){
            pantalla.value = "0";
        }
        pantalla.value += ".";
        coma = true;
    }
});

//AC
bottonClear.addEventListener("click", function () {
  pantalla.value = "";
});

//Esborrar
bottonEsborra.addEventListener ("click", function(){
  pantalla.value = pantalla.value.substring(0, pantalla.value.length - 1);
})