const sentences = [
  "Type this sentence as fast and accurately as you can.",
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes perfect, keep typing every day.",
  "Learning to code requires patience and persistence.",
  "JavaScript is fun once you understand the basics."
];

const sentenceElz = document.getElementById("sentence");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const errorsEl = document.getElementById("errors");
const restart = document.getElementById("restart");
const progressBar = document.getElementById("progress");

let startTime = null;
let timer = null;

function pickRandomSentence() {
  const randomIndex = Math.floor(Math.random() * sentences.length);
  sentenceElz.innerText = sentences[randomIndex];
}

function updateStats() {
  const sentence = sentenceElz.innerText;
  const inputText = input.value;

  let errors = 0;
  for (let i = 0; i < inputText.length; i++) {
    if (inputText[i] !== sentence[i]) errors++;
  }
  errorsEl.innerText = errors;

  const wordsTyped = inputText.trim().split(/\s+/).filter(w => w !== "").length;
  const minutes = Math.max((new Date() - startTime)/60000, 0.01);
  wpmEl.innerText = Math.round(wordsTyped / minutes);

  timeEl.innerText = Math.floor((new Date() - startTime)/1000);

  const progress = Math.min((inputText.length / sentence.length) * 100, 100);
  progressBar.style.width = progress + "%";

  if (inputText === sentence) {
    clearInterval(timer);
    input.disabled = true;
    alert(`Finished! WPM: ${wpmEl.innerText}, Errors: ${errorsEl.innerText}`);
  }

  if (inputText.length >= sentence.length) {
    clearInterval(timer);
    input.disabled = true;
    alert(`Finished! WPM: ${wpmEl.innerText}, Errors: ${errorsEl.innerText}`);
  }
}

input.addEventListener("input", () => {
  if (!startTime) {
    startTime = new Date();
    timer = setInterval(updateStats, 300);
  }
  updateStats();
});

restart.addEventListener("click", () => {
  if (timer) clearInterval(timer);
  startTime = null;
  timer = null;

  input.value = "";
  input.disabled = false;
  timeEl.innerText = 0;
  wpmEl.innerText = 0;
  errorsEl.innerText = 0;
  progressBar.style.width = "0%";

  pickRandomSentence();
});

pickRandomSentence();
