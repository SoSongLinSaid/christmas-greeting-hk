const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const enterButton = document.getElementById("enterButton");
const nextLine = document.getElementById("nextLine");
const speechBubble = document.getElementById("speechBubble");
const lineCount = document.getElementById("lineCount");
const mouth = document.getElementById("aobaiMouth");

const dialogue = [
  "今年有冇乖乖？讲真话，唔好逼我查账。",
  "我睇你个样就知：今年又系『下个月一定开始储钱』。",
  "唔紧要，做人最紧要开心。钱无咗可以再赚，假期无咗就真系无。",
  "好啦，准你过关。记住：圣诞可以乱过，礼物唔可以唔收！"
];
let dialogueIndex = 0;
let musicStarted = false;

function setMusicState(playing) {
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "音乐播放中" : "开启背景音乐";
}
async function playMusic() {
  try {
    music.volume = 0.72;
    music.muted = false;
    await music.play();
    musicStarted = true;
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
    musicLabel.textContent = "点此播放音乐";
  }
}
function pauseMusic() {
  music.pause();
  setMusicState(false);
}
musicToggle.addEventListener("click", () => {
  if (music.paused) playMusic();
  else pauseMusic();
});
music.addEventListener("playing", () => setMusicState(true));
music.addEventListener("pause", () => setMusicState(false));
music.addEventListener("error", () => {
  setMusicState(false);
  musicLabel.textContent = "找不到音乐文件";
});

function animateMouth(duration = 1500) {
  mouth.classList.add("talking");
  window.setTimeout(() => mouth.classList.remove("talking"), duration);
}
function speakCurrentLine() {
  speechBubble.textContent = dialogue[dialogueIndex];
  lineCount.textContent = `${String(dialogueIndex + 1).padStart(2, "0")} / ${String(dialogue.length).padStart(2, "0")}`;
  animateMouth(Math.max(1100, dialogue[dialogueIndex].length * 65));
}
nextLine.addEventListener("click", () => {
  dialogueIndex = (dialogueIndex + 1) % dialogue.length;
  speakCurrentLine();
});

enterButton.addEventListener("click", async () => {
  document.getElementById("scene").scrollIntoView({ behavior: "smooth" });
  if (music.paused) await playMusic();
  speakCurrentLine();
});

document.querySelectorAll(".choice-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".choice-card").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
    document.getElementById("reaction").textContent = card.dataset.reply;
    animateMouth(1900);
  });
});

document.getElementById("giftButton").addEventListener("click", () => {
  const result = document.getElementById("giftResult");
  result.hidden = false;
  document.getElementById("giftButton").textContent = "🎁 礼物已拆开";
  animateMouth(2200);
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Respect browser autoplay rules: music starts from the visitor's deliberate button tap.
setMusicState(false);
