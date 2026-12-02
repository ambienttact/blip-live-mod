const exampleOptions = document.querySelector(".example-options");
const exampleButtons = exampleOptions.querySelectorAll("button");

function selectExample(selected) {
  for (const button of exampleButtons) {
    const video = document.getElementById(button.getAttribute("aria-controls"));
    const active = button === selected;
    if (!active) video.pause();
    video.hidden = !active;
    button.setAttribute("aria-pressed", String(active));
  }
}

for (const button of exampleButtons) {
  button.addEventListener("click", () => selectExample(button));
}
selectExample(exampleButtons[0]);
exampleOptions.hidden = false;

for (const playButton of document.querySelectorAll(".video-play")) {
  const video = document.getElementById(playButton.getAttribute("aria-controls"));
  function showCover() {
    video.controls = false;
    playButton.hidden = false;
  }
  function showPlayer() {
    playButton.hidden = true;
    video.controls = true;
  }
  showCover();
  playButton.addEventListener("click", async () => {
    showPlayer();
    video.focus();
    try {
      await video.play();
    } catch {
      // Keep native controls available if the browser blocks playback.
      video.controls = true;
    }
  });
  video.addEventListener("play", showPlayer);
  video.addEventListener("ended", showCover);
}

const baseline = document.querySelector("#baseline");
const notes = {
  base: "VideoChat3 sees RGB at every step. This comparison includes both multimodal adaptation and learned input selection.",
  rgb: "ProMM is a multimodal proactive model with a fixed input policy. Here it receives RGB at every step.",
  all: "ProMM is a multimodal proactive model with a fixed input policy. Here it receives every available modality at every step."
};
function updateComparison() {
  for (const card of document.querySelectorAll(".score")) {
    const value = Number(card.dataset[baseline.value]);
    const delta = Number(card.dataset.ours) - value;
    card.querySelector(".base-value").textContent = value.toFixed(1);
    card.querySelector(".track i").style.width = value + "%";
    card.querySelector(".difference").textContent = (delta >= 0 ? "+" : "−") + Math.abs(delta).toFixed(1) + " points";
  }
  document.querySelector("#baseline-name").textContent = baseline.selectedOptions[0].textContent;
  document.querySelector("#comparison-note").textContent = notes[baseline.value];
}
baseline.addEventListener("change", updateComparison);
updateComparison();
document.querySelector("#baseline-control").hidden = false;
