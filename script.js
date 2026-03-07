const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const question = document.getElementById("question");
const details = document.getElementById("details");

let yesSize = 1;

// When YES is clicked
yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  details.classList.remove("hidden");
});

// NO button runs away
noBtn.addEventListener("mouseover", () => {

  // random movement
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.style.transition = "transform 0.3s ease";

  // grow YES button
  yesSize += 0.2;
  yesBtn.style.transform = `scale(${yesSize})`;
  yesBtn.style.transition = "transform 0.3s ease";

});