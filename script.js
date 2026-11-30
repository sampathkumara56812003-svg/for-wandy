// A tiny original melody made with Web Audio, so no external music file is required.
function playSoftMelody() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 783.99, 1046.5];
  const start = ctx.currentTime + 0.05;
  notes.forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    const when = start + index * 0.34;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.10, when + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.30);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + 0.32);
  });
  setTimeout(() => ctx.close(), 3600);
}

function heartBurst(x, y) {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = Math.random() > 0.45 ? "♥" : "♡";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${14 + Math.random() * 20}px`;
    heart.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
    heart.style.setProperty("--dy", `${(Math.random() - 0.7) * 250}px`);
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  }
}

const heartButton = document.getElementById("heartButton");
if (heartButton) {
  heartButton.addEventListener("click", () => {
    const rect = heartButton.getBoundingClientRect();
    heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    playSoftMelody();
    heartButton.disabled = true;
    heartButton.style.pointerEvents = "none";
    setTimeout(() => { window.location.href = "letter.html"; }, 1450);
  });
}
