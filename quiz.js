// Each set lists the correct answer first, followed by three p10801 choices.
const questions = [
  ["Mi taza es de ___.", "My cup is made of ceramic.", "cerámica", "danza", "melodía", "pintura"],
  ["Hay una ___ de piedra en el parque.", "There is a stone sculpture in the park.", "escultura", "pintura", "paleta", "reseña"],
  ["Pintamos un ___ en la pared.", "We paint a mural on the wall.", "mural", "micrófono", "tambor", "poema"],
  ["María pinta su propia cara en un ___.", "María paints her own face in a self-portrait.", "autorretrato", "mural", "poema", "gesto"],
  ["La pintura de frutas sobre la mesa es una ___.", "The painting of fruit on the table is a still life.", "naturaleza muerta", "reseña", "danza", "melodía"],
  ["Mezclo los colores en la ___.", "I mix the colors on the palette.", "paleta", "entrada", "letra", "escultura"],
  ["Marta moja el ___ en pintura azul.", "Marta dips the brush in blue paint.", "pincel", "poema", "tambor", "micrófono"],
  ["Ana escribe poemas. Es una ___.", "Ana writes poems. She is a poet.", "poeta", "escultora", "paleta", "reseña"],
  ["El cuadro solo tiene líneas y colores. Es ___.", "The painting has only lines and colors. It is abstract.", "abstracto", "sentado", "parado", "famoso"],
  ["En la foto, las montañas se ven lejos, en el ___.", "In the photo, the mountains look far away, in the background.", "fondo", "primer plano", "escenario", "taller"],
  ["Mi perro se ve cerca en la foto, en el ___.", "My dog looks close in the photo, in the foreground.", "primer plano", "fondo", "escenario", "taller"],
  ["Cien años son un ___.", "One hundred years make a century.", "siglo", "paso", "ritmo", "tema"],
  ["El ___ del libro es la amistad.", "The subject of the book is friendship.", "tema", "siglo", "aplauso", "compás"],
  ["Todos aplauden. Oigo el ___.", "Everyone claps. I hear the applause.", "aplauso", "poema", "gesto", "tema"],
  ["Compro una ___ para el concierto.", "I buy a ticket for the concert.", "entrada", "paleta", "reseña", "melodía"],
  ["La cantante sube al ___ para cantar.", "The singer goes up on the stage to sing.", "escenario", "fondo", "taller", "siglo"],
  ["Uso un ___ para cantar más fuerte.", "I use a microphone to sing louder.", "micrófono", "pincel", "poema", "retrato"],
  ["Luis está ___ en una silla.", "Luis is seated in a chair.", "sentado", "parado", "abstracto", "clásico"],
  ["Leo un ___ de cuatro versos.", "I read a four-line poem.", "poema", "mural", "retrato", "gesto"],
  ["El escultor trabaja en su ___.", "The sculptor works in his workshop.", "taller", "escenario", "fondo", "primer plano"],
  ["Nos gusta la ___ y bailamos todos los días.", "We like dance and we dance every day.", "danza", "cerámica", "pintura", "escultura"],
  ["Las palabras de la canción son la ___.", "The words of the song are the lyrics.", "letra", "melodía", "danza", "reseña"],
  ["Silbo la ___ de la canción.", "I whistle the melody of the song.", "melodía", "letra", "reseña", "danza"],
  ["El músico golpea el ___ con dos palos.", "The musician hits the drum with two sticks.", "tambor", "micrófono", "pincel", "mural"],
  ["Soplo para tocar la ___.", "I blow to play the trumpet.", "trompeta", "paleta", "pintura", "escultura"],
  ["Sara va a ___ en una obra de teatro.", "Sara is going to act in a play.", "actuar", "exagerar", "pararse", "volverse"],
  ["Hay dos perros, pero Pablo dice que hay cien. Le gusta ___.", "There are two dogs, but Pablo says there are a hundred. He likes to exaggerate.", "exagerar", "actuar", "pararse", "inspirar"],
  ["Digo adiós con un ___ de la mano.", "I say goodbye with a hand gesture.", "gesto", "poema", "retrato", "tema"],
  ["Pinto un ___ de mi abuelo.", "I paint a portrait of my grandfather.", "retrato", "autorretrato", "tambor", "poema"],
  ["Quiero ___ mi dibujo a mis amigos.", "I want to show my drawing to my friends.", "mostrar", "exagerar", "pararse", "volverse"]
];

const choiceBubble = document.querySelector("#choice-bubble");
const choices = document.querySelector("#choices");
const sentence = document.querySelector("#sentence");
const spanishSentence = document.createElement("span");
const finalScore = document.querySelector("#final-score");
const next = document.querySelector("#next");
const result = document.querySelector("#result");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let round;
let index;
let correct;
let selectedAnswer;
let resultTimer;

function shuffle(items) {
  const shuffled = [...items];
  for (let current = shuffled.length - 1; current > 0; current--) {
    const random = Math.floor(Math.random() * (current + 1));
    [shuffled[current], shuffled[random]] = [shuffled[random], shuffled[current]];
  }
  return shuffled;
}

function setChoicesOpen(blank, open) {
  choiceBubble.classList.toggle("open", open);
  blank.setAttribute("aria-expanded", String(open));
}

function updateSentenceAction() {
  const inSpanish = sentence.lang === "es";
  sentence.setAttribute("role", inSpanish && !selectedAnswer ? "group" : "button");
  sentence.title = inSpanish ? "Show English" : "Show Spanish";
  sentence.setAttribute("aria-label", sentence.textContent + " — " + sentence.title);
}

function renderQuestion() {
  const [spanish, , ...options] = round[index];
  const [before, after] = spanish.split("___");
  const blank = document.createElement("button");
  blank.id = "blank";
  blank.type = "button";
  blank.setAttribute("aria-label", "Show answer choices");
  blank.setAttribute("aria-controls", "choice-bubble");
  setChoicesOpen(blank, false);

  selectedAnswer = null;
  clearTimeout(resultTimer);
  result.textContent = "";
  sentence.lang = "es";
  spanishSentence.replaceChildren(before, blank, after);
  sentence.replaceChildren(spanishSentence);
  updateSentenceAction();
  finalScore.hidden = true;
  next.hidden = true;
  choices.replaceChildren(...shuffle(options).map((word) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.textContent = word;
    choice.addEventListener("click", () => submitAnswer(word, blank));
    return choice;
  }));

  blank.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") setChoicesOpen(blank, true);
  });
  blank.addEventListener("click", () => {
    setChoicesOpen(blank, true);
    choices.firstElementChild.focus({ preventScroll: true });
  });
  return blank;
}

async function submitAnswer(word, blank) {
  if (selectedAnswer) return;
  const [, , answer] = round[index];
  const isCorrect = word === answer;
  if (isCorrect) correct++;

  selectedAnswer = document.createElement("span");
  selectedAnswer.className = "answer";
  selectedAnswer.textContent = word;
  setChoicesOpen(blank, false);
  blank.replaceWith(selectedAnswer);
  result.textContent = isCorrect ? "Correct" : "Incorrect";
  result.className = isCorrect ? "correct" : "incorrect";
  resultTimer = setTimeout(() => { result.textContent = ""; }, 3000);

  if (!isCorrect && !reducedMotion.matches) {
    const flash = selectedAnswer.animate([
      { color: "#a61b1b", offset: 0 },
      { color: "#a61b1b", offset: 0.55 },
      { color: "#18382e", offset: 0.551 },
      { color: "#18382e", offset: 1 }
    ], { duration: 420, iterations: 2 });
    await flash.finished.catch(() => {});
  }

  selectedAnswer.textContent = answer;
  selectedAnswer.classList.add("correct");

  updateSentenceAction();
  const lastQuestion = index === round.length - 1;
  next.hidden = false;
  next.textContent = lastQuestion ? "Play again" : "Next question";
  if (lastQuestion) {
    finalScore.textContent = correct + " of " + round.length + " correct";
    finalScore.hidden = false;
  }

  sentence.focus({ preventScroll: true });
}

function toggleLanguage() {
  if (sentence.lang === "es") {
    const blank = spanishSentence.querySelector("#blank");
    if (blank) setChoicesOpen(blank, false);
    sentence.lang = "en";
    sentence.textContent = round[index][1];
  } else {
    sentence.lang = "es";
    sentence.replaceChildren(spanishSentence);
  }
  updateSentenceAction();
}

function startRound() {
  round = shuffle(questions);
  index = 0;
  correct = 0;
  return renderQuestion();
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !choiceBubble.classList.contains("open")) return;
  const blank = document.querySelector("#blank");
  setChoicesOpen(blank, false);
  blank.focus({ preventScroll: true });
});
sentence.addEventListener("click", (event) => {
  if (!event.target.closest("#blank")) toggleLanguage();
});
sentence.addEventListener("keydown", (event) => {
  if (event.target !== sentence || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  toggleLanguage();
});
next.addEventListener("click", () => {
  if (index === round.length - 1) {
    startRound().focus();
  } else {
    index++;
    renderQuestion().focus();
  }
});

startRound();
