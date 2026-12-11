// Glosses follow the Spanish word order. The blank takes one gloss, even for a multiword answer.
// The correct answer comes first, followed by three p10801 choices.
const questions = [
  ["Mi taza es de ___.", "My|cup|is|made of|ceramic", "cerámica", "danza", "melodía", "pintura"],
  ["Hay una ___ de piedra en el parque.", "There is|a|sculpture|made of|stone|in|the|park", "escultura", "pintura", "paleta", "reseña"],
  ["Pintamos un ___ en la pared.", "We paint|a|mural|on|the|wall", "mural", "micrófono", "tambor", "poema"],
  ["María pinta su propia cara en un ___.", "María|paints|her|own|face|in|a|self-portrait", "autorretrato", "mural", "poema", "gesto"],
  ["La pintura de frutas sobre la mesa es una ___.", "The|painting|of|fruit|on|the|table|is|a|still life", "naturaleza muerta", "reseña", "danza", "melodía"],
  ["Mezclo los colores en la ___.", "I mix|the|colors|on|the|palette", "paleta", "entrada", "letra", "escultura"],
  ["Marta moja el ___ en pintura azul.", "Marta|dips|the|brush|in|paint|blue", "pincel", "poema", "tambor", "micrófono"],
  ["Ana escribe poemas. Es una ___.", "Ana|writes|poems|She is|a|poet", "poeta", "escultora", "paleta", "reseña"],
  ["El cuadro solo tiene líneas y colores. Es ___.", "The|painting|only|has|lines|and|colors|It is|abstract", "abstracto", "sentado", "parado", "famoso"],
  ["En la foto, las montañas se ven lejos, en el ___.", "In|the|photo|the|mountains|appear (with ven)|are seen|far away|in|the|background", "fondo", "primer plano", "escenario", "taller"],
  ["Mi perro se ve cerca en la foto, en el ___.", "My|dog|appears (with ve)|looks|nearby|in|the|photo|in|the|foreground", "primer plano", "fondo", "escenario", "taller"],
  ["Cien años son un ___.", "One hundred|years|are|a|century", "siglo", "paso", "ritmo", "tema"],
  ["El ___ del libro es la amistad.", "The|subject|of the|book|is|the|friendship", "tema", "siglo", "aplauso", "compás"],
  ["Todos aplauden. Oigo el ___.", "Everyone|claps|I hear|the|applause", "aplauso", "poema", "gesto", "tema"],
  ["Compro una ___ para el concierto.", "I buy|a|ticket|for|the|concert", "entrada", "paleta", "reseña", "melodía"],
  ["La cantante sube al ___ para cantar.", "The|singer|goes up|to the|stage|to|sing", "escenario", "fondo", "taller", "siglo"],
  ["Uso un ___ para cantar más fuerte.", "I use|a|microphone|to|sing|more|loudly", "micrófono", "pincel", "poema", "retrato"],
  ["Luis está ___ en una silla.", "Luis|is|seated|in|a|chair", "sentado", "parado", "abstracto", "clásico"],
  ["Leo un ___ de cuatro versos.", "I read|a|poem|of|four|lines", "poema", "mural", "retrato", "gesto"],
  ["El escultor trabaja en su ___.", "The|sculptor|works|in|his|workshop", "taller", "escenario", "fondo", "primer plano"],
  ["Nos gusta la ___ y bailamos todos los días.", "To us|is pleasing|the|dance|and|we dance|all|the|days", "danza", "cerámica", "pintura", "escultura"],
  ["Las palabras de la canción son la ___.", "The|words|of|the|song|are|the|lyrics", "letra", "melodía", "danza", "reseña"],
  ["Silbo la ___ de la canción.", "I whistle|the|melody|of|the|song", "melodía", "letra", "reseña", "danza"],
  ["El músico golpea el ___ con dos palos.", "The|musician|hits|the|drum|with|two|sticks", "tambor", "micrófono", "pincel", "mural"],
  ["Soplo para tocar la ___.", "I blow|to|play|the|trumpet", "trompeta", "paleta", "pintura", "escultura"],
  ["Sara va a ___ en una obra de teatro.", "Sara|is going|to|act|in|a|work|of|theater", "actuar", "exagerar", "pararse", "volverse"],
  ["Hay dos perros, pero Pablo dice que hay cien. Le gusta ___.", "There are|two|dogs|but|Pablo|says|that|there are|a hundred|To him|is pleasing|exaggerate", "exagerar", "actuar", "pararse", "inspirar"],
  ["Digo adiós con un ___ de la mano.", "I say|goodbye|with|a|gesture|of|the|hand", "gesto", "poema", "retrato", "tema"],
  ["Pinto un ___ de mi abuelo.", "I paint|a|portrait|of|my|grandfather", "retrato", "autorretrato", "tambor", "poema"],
  ["Quiero ___ mi dibujo a mis amigos.", "I want|to show|my|drawing|to|my|friends", "mostrar", "exagerar", "pararse", "volverse"]
];

const choiceBubble = document.querySelector("#choice-bubble");
const choices = document.querySelector("#choices");
const sentence = document.querySelector("#sentence");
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

function translatedWord(spanish, english) {
  const word = document.createElement("span");
  word.className = "translated-word";
  word.tabIndex = 0;

  const original = document.createElement("span");
  original.className = "original";
  original.textContent = spanish;

  const gloss = document.createElement("span");
  gloss.className = "gloss";
  gloss.lang = "en";
  gloss.textContent = english;

  word.append(original, gloss);
  return word;
}

function renderQuestion() {
  const [spanish, glosses, ...options] = round[index];
  const translations = glosses.split("|")[Symbol.iterator]();
  const blank = document.createElement("span");
  blank.id = "blank";
  blank.setAttribute("aria-label", "blank");
  let answerGloss;
  const parts = spanish.split(/(___|\p{L}+)/u).map((part, index) => {
    if (index % 2 === 0) return part;
    const gloss = translations.next().value;
    if (part !== "___") return translatedWord(part, gloss);

    answerGloss = gloss;
    return blank;
  });
  choiceBubble.classList.remove("answered");

  selectedAnswer = null;
  clearTimeout(resultTimer);
  result.textContent = "";
  sentence.replaceChildren(...parts);
  finalScore.hidden = true;
  next.hidden = true;
  choices.replaceChildren(...shuffle(options).map((word) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.textContent = word;
    choice.addEventListener("click", () => submitAnswer(word, blank, answerGloss));
    return choice;
  }));

  return choices.firstElementChild;
}

async function submitAnswer(word, blank, answerGloss) {
  if (selectedAnswer) return;
  const [, , answer] = round[index];
  const isCorrect = word === answer;
  if (isCorrect) correct++;

  selectedAnswer = document.createElement("span");
  selectedAnswer.className = "answer";
  selectedAnswer.textContent = word;
  choiceBubble.classList.add("answered");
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

  selectedAnswer.replaceChildren(translatedWord(answer, answerGloss));
  selectedAnswer.classList.add("correct");

  const lastQuestion = index === round.length - 1;
  next.hidden = false;
  next.textContent = lastQuestion ? "Play again" : "Next question";
  if (lastQuestion) {
    finalScore.textContent = correct + " of " + round.length + " correct";
    finalScore.hidden = false;
  }

  sentence.focus({ preventScroll: true });
}

function startRound() {
  round = shuffle(questions);
  index = 0;
  correct = 0;
  return renderQuestion();
}

next.addEventListener("click", () => {
  if (index === round.length - 1) {
    startRound().focus();
  } else {
    index++;
    renderQuestion().focus();
  }
});

startRound();
