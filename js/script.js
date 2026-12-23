const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const enterButton = document.getElementById("enterButton");
const nextLine = document.getElementById("nextLine");
const speechBubble = document.getElementById("speechBubble");
const lineCount = document.getElementById("lineCount");
const mouth = document.getElementById("aobaiMouth");

const dialogue = [
  "今年有冇乖乖？讲真话。我手上有你全年消费记录，唔好扮清高。",
  "你年头话要存钱，年中话要奖励自己，年尾话：明年先啦。你个储蓄计划系咪用农历计算？",
  "返工就话自己系公司栋梁；一到开会，个镜头即刻坏。你唔系远程办公，你系远程失踪。",
  "老板叫你有问题随时搵佢。你真系搵佢，佢就随时唔得闲。呢个叫量子管理。",
  "你话今年要早睡，结果凌晨两点仲喺度刷短视频。手机电量都比你人生目标更有续航。",
  "算啦，圣诞节唔审你啦。礼物照收，明年继续努力扮大人！"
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
  document.getElementById("giftButton").textContent = "✉️ 密函已阅 · 唔准退货";
  animateMouth(2200);
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Respect browser autoplay rules: music starts from the visitor's deliberate button tap.
setMusicState(false);
