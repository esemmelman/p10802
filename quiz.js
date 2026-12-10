// Each set lists the correct answer first, followed by three p10801 choices.
const questions = [
  ["La taza está hecha de ___.", "The cup is made of ceramic.", "cerámica", "danza", "melodía", "pintura"],
  ["En el parque hay una ___ de piedra con forma de caballo.", "In the park there is a stone sculpture shaped like a horse.", "escultura", "pintura", "paleta", "reseña"],
  ["Los niños pintan un ___ enorme en la pared de la escuela.", "The children paint a huge mural on the school wall.", "mural", "micrófono", "tambor", "poema"],
  ["María se pinta a sí misma. Hace un ___.", "María paints herself. She makes a self-portrait.", "autorretrato", "mural", "poema", "gesto"],
  ["El cuadro muestra solo frutas sobre una mesa. Es una ___.", "The painting shows only fruit on a table. It is a still life.", "naturaleza muerta", "reseña", "danza", "melodía"],
  ["En la ___, el pintor mezcla los colores antes de pintar.", "On the palette, the painter mixes the colors before painting.", "paleta", "entrada", "letra", "escultura"],
  ["Marta moja el ___ en pintura azul.", "Marta dips the brush in blue paint.", "pincel", "poema", "tambor", "micrófono"],
  ["Ana escribe versos. Es una ___.", "Ana writes verses. She is a poet.", "poeta", "escultora", "paleta", "reseña"],
  ["El cuadro no muestra personas ni cosas. Solo tiene líneas y colores. Es ___.", "The painting shows no people or objects. It has only lines and colors. It is abstract.", "abstracto", "sentado", "parado", "famoso"],
  ["En el dibujo, las montañas están muy lejos, en el ___.", "In the drawing, the mountains are far away, in the background.", "fondo", "primer plano", "escenario", "taller"],
  ["En la foto, mi perro está muy cerca de la cámara, en el ___.", "In the photo, my dog is very close to the camera, in the foreground.", "primer plano", "fondo", "escenario", "taller"],
  ["Cien años son un ___.", "One hundred years make a century.", "siglo", "paso", "ritmo", "tema"],
  ["El libro habla de la amistad. La amistad es el ___.", "The book is about friendship. Friendship is the subject.", "tema", "siglo", "aplauso", "compás"],
  ["Al final del show, todos baten las manos. Oigo el ___.", "At the end of the show, everyone claps. I hear the applause.", "aplauso", "poema", "gesto", "tema"],
  ["Para entrar al concierto, compro una ___.", "To get into the concert, I buy a ticket.", "entrada", "paleta", "reseña", "melodía"],
  ["La cantante sube al ___ para cantar frente al público.", "The singer goes up on the stage to sing in front of the audience.", "escenario", "fondo", "taller", "siglo"],
  ["La cantante canta con un ___ para que todos la oigan.", "The singer sings into a microphone so everyone can hear her.", "micrófono", "pincel", "poema", "retrato"],
  ["Luis está ___ en una silla.", "Luis is seated in a chair.", "sentado", "parado", "abstracto", "clásico"],
  ["Leo un ___ de cuatro versos.", "I read a four-line poem.", "poema", "mural", "retrato", "gesto"],
  ["El escultor hace sus esculturas en su ___, donde guarda sus herramientas.", "The sculptor makes his sculptures in his workshop, where he keeps his tools.", "taller", "escenario", "fondo", "primer plano"],
  ["Nos gusta la ___ y bailamos todos los días.", "We like dance and we dance every day.", "danza", "cerámica", "pintura", "escultura"],
  ["Sé la ___ de la canción. Puedo cantar todas las palabras.", "I know the lyrics to the song. I can sing all the words.", "letra", "melodía", "danza", "reseña"],
  ["Silbo la ___ de la canción.", "I whistle the melody of the song.", "melodía", "letra", "reseña", "danza"],
  ["El músico golpea el ___ con dos palos.", "The musician hits the drum with two sticks.", "tambor", "micrófono", "pincel", "mural"],
  ["La música sale de la ___ cuando soplo en ella.", "Music comes out of the trumpet when I blow into it.", "trompeta", "paleta", "pintura", "escultura"],
  ["Sara va a ___ en una obra de teatro. Tiene el papel de la reina.", "Sara is going to act in a play. She plays the queen.", "actuar", "exagerar", "pararse", "volverse"],
  ["Hay dos perros, pero Pablo dice que hay cien. Le gusta ___.", "There are two dogs, but Pablo says there are a hundred. He likes to exaggerate.", "exagerar", "actuar", "pararse", "inspirar"],
  ["Para decir adiós sin hablar, hago un ___ con la mano.", "To say goodbye without speaking, I make a gesture with my hand.", "gesto", "poema", "retrato", "tema"],
  ["Pinté la cara de mi abuelo. Es un ___ de él.", "I painted my grandfather’s face. It is a portrait of him.", "retrato", "autorretrato", "tambor", "poema"],
  ["Quiero ___ mi nuevo dibujo a mis amigos para que lo vean.", "I want to show my new drawing to my friends so they can see it.", "mostrar", "exagerar", "pararse", "volverse"]
];

const progress = document.querySelector("#progress");
const score = document.querySelector("#score");
const instruction = document.querySelector("#instruction");
const choiceBubble = document.querySelector("#choice-bubble");
const choices = document.querySelector("#choices");
const sentence = document.querySelector("#sentence");
const translation = document.querySelector("#translation");
const next = document.querySelector("#next");
const feedback = document.querySelector("#feedback");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackDetail = document.querySelector("#feedback-detail");

let round;
let index;
let correct;
let answered;

function shuffle(items) {
  const shuffled = [...items];
  for (let current = shuffled.length - 1; current > 0; current--) {
    const random = Math.floor(Math.random() * (current + 1));
    [shuffled[current], shuffled[random]] = [shuffled[random], shuffled[current]];
  }
  return shuffled;
}

function positionChoices() {
  if (!choiceBubble.matches(":popover-open")) return;
  const blank = document.querySelector("#blank").getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const gap = 14;
  const edge = 12;
  const center = blank.left + blank.width / 2;
  const width = choiceBubble.offsetWidth;
  const left = Math.max(edge, Math.min(center - width / 2, viewportWidth - width - edge));
  const above = blank.top - gap - edge;
  const below = viewportHeight - blank.bottom - gap - edge;
  const borderHeight = choiceBubble.offsetHeight - choices.offsetHeight;
  const preferAbove = above >= choices.scrollHeight + borderHeight || above >= below;
  const available = preferAbove ? above : below;

  choiceBubble.style.setProperty("--choice-height", Math.max(0, available - borderHeight) + "px");
  choiceBubble.style.setProperty("--tail", center - left + "px");
  choiceBubble.dataset.side = preferAbove ? "above" : "below";
  choiceBubble.style.left = left + "px";
  choiceBubble.style.top = (preferAbove
    ? blank.top - gap - choiceBubble.offsetHeight
    : blank.bottom + gap) + "px";
}

function renderQuestion() {
  const [spanish, , ...options] = round[index];
  const [before, after] = spanish.split("___");
  const blank = document.createElement("button");
  blank.id = "blank";
  blank.type = "button";
  blank.setAttribute("aria-label", "Show answer choices");
  blank.setAttribute("popovertarget", "choice-bubble");

  answered = false;
  progress.textContent = "Question " + (index + 1) + " of " + round.length;
  score.textContent = "Score " + correct + " / " + index;
  instruction.textContent = "Tap the blank to see four choices.";
  sentence.removeAttribute("role");
  sentence.removeAttribute("tabindex");
  sentence.removeAttribute("aria-controls");
  sentence.removeAttribute("aria-expanded");
  sentence.replaceChildren(before, blank, after);
  translation.hidden = true;
  translation.textContent = "";
  next.hidden = true;
  choices.replaceChildren(...shuffle(options).map((word) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.textContent = word;
    choice.addEventListener("click", () => submitAnswer(word, blank));
    return choice;
  }));

  return blank;
}

function submitAnswer(word, blank) {
  if (answered) return;
  answered = true;
  const [, english, answer] = round[index];
  const isCorrect = word === answer;
  if (isCorrect) correct++;

  const selected = document.createElement("span");
  selected.className = isCorrect ? "answer" : "answer wrong";
  selected.textContent = word;
  choiceBubble.hidePopover();
  blank.replaceWith(selected);
  score.textContent = "Score " + correct + " / " + (index + 1);
  instruction.textContent = "Tap the sentence to reveal the English.";
  translation.textContent = english;
  sentence.setAttribute("role", "button");
  sentence.tabIndex = 0;
  sentence.setAttribute("aria-controls", "translation");
  sentence.setAttribute("aria-expanded", "false");
  next.hidden = false;
  next.textContent = index === round.length - 1 ? "Play again" : "Next question";

  feedback.dataset.result = isCorrect ? "correct" : "wrong";
  feedbackTitle.textContent = isCorrect ? "Correct!" : "Incorrect";
  const answerText = document.createElement("strong");
  answerText.lang = "es";
  answerText.textContent = answer;
  feedbackDetail.replaceChildren(
    isCorrect ? "" : "Correct answer: ",
    answerText
  );
  feedback.showModal();
}

function revealEnglish() {
  if (!answered || feedback.open) return;
  translation.hidden = false;
  sentence.setAttribute("aria-expanded", "true");
  instruction.textContent = "English translation shown below.";
}

function startRound() {
  round = shuffle(questions);
  index = 0;
  correct = 0;
  return renderQuestion();
}

choiceBubble.addEventListener("toggle", (event) => {
  if (event.newState !== "open") return;
  positionChoices();
  choices.firstElementChild.focus({ preventScroll: true });
});
window.addEventListener("resize", positionChoices);
window.addEventListener("scroll", positionChoices);
sentence.addEventListener("click", revealEnglish);
sentence.addEventListener("keydown", (event) => {
  if (event.target !== sentence || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  revealEnglish();
});
feedback.addEventListener("close", () => sentence.focus());
next.addEventListener("click", () => {
  if (index === round.length - 1) {
    startRound().focus();
  } else {
    index++;
    renderQuestion().focus();
  }
});

startRound();
