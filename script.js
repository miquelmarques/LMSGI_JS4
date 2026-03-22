// Exercici 1
// TODO: Completa els onclick dels botons a l'HTML perquè cridin aquestes funcions.

const resultat = document.getElementById("resultat");
const llista = document.getElementById("llista");
const titol = document.getElementById("titol");

// Exercici 2
function mostrarMissatge() {
  const nom = document.getElementById("nom").value;
  const missatgeBase = "Hola";
  resultat.textContent = `${missatgeBase}, ${nom}`;
  // TODO: completar amb innerHTML o textContent per mostrar missatgeBase i el nom
}

// Exercici 3
function afegirElement() {
  const nou = document.createElement("li");
  // TODO: completar el text de l'element nou
  nou.innerHTML = `${document.getElementById("nom").value}`;
  llista.appendChild(nou);
  // TODO: afegeix l'element a la llista
}

// Exercici 4
function mostrarDades() {
  const nom = document.getElementById("nom").value;
  const edat = document.getElementById("edat").value;
  resultat.textContent = `Hola,${nom} tens ${edat} anys.`;
  // TODO: declarar una constant i mostrar les dades al resultat

}

// Exercici 5
function canviarColor() {
  const color = document.getElementById("color").value;
  titol.style.color = color;
  // TODO: canvia el color del títol o del resultat
}

function netejarZona() {
  // TODO: neteja el text del resultat i buida la llista
  resultat.innerHTML = "";
  llista.innerHTML = "";
}
