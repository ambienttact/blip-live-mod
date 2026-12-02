const modalities = {
  rgb: ["First-person RGB image of a kitchen worktop", "RGB preserves the full scene in color."],
  depth: ["Grayscale depth map of the kitchen worktop", "Depth encodes the distance to surfaces in the scene."],
  gaze: ["Gaze-centered image of the kitchen with softened peripheral detail", "Gaze preserves detail around the wearer’s point of attention."]
};

const buttons = document.querySelectorAll("[data-mode]");
const scene = document.querySelector("#scene");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    const [description, caption] = modalities[mode];
    scene.src = "assets/" + mode + ".png";
    scene.alt = description;
    document.querySelector("#scene-note").textContent = caption;
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
  });
}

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
