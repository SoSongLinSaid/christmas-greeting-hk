const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const enterButton = document.getElementById("enterButton");
const nextLine = document.getElementById("nextLine");
const speechBubble = document.getElementById("speechBubble");
const lineCount = document.getElementById("lineCount");
const mouth = document.getElementById("aobaiMouth");
const characterStatus = document.getElementById("characterStatus");

const dialogue = [
  "今年有冇乖乖？讲真话。我手上有你全年消费记录，唔好扮清高。",
  "你年头话要存钱，年中话要奖励自己，年尾话：明年先啦。你个储蓄计划系咪用农历计算？",
  "返工就话自己系公司栋梁；一到开会，个镜头即刻坏。你唔系远程办公，你系远程失踪。",
  "老板叫你有问题随时搵佢。你真系搵佢，佢就随时唔得闲。呢个叫量子管理。",
  "你话今年要早睡，结果凌晨两点仲喺度刷短视频。手机电量都比你人生目标更有续航。",
  "算啦，圣诞节唔审你啦。礼物照收，明年继续努力扮大人！"
];
let dialogueIndex = 0;
let audioContext = null;
let analyser = null;
let audioSource = null;
let audioFrame = 0;
let speechTimer = 0;
let speakingUntil = 0;
const waveform = new Uint8Array(1024);

function setMusicState(playing) {
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "音乐播放中" : "开启背景音乐";
  if (characterStatus) {
    characterStatus.textContent = playing ? "鳌拜正在跟随音乐摇摆" : "鳌拜正在待机 · 等音乐响起";
  }
}

function setMouth(openAmount = 0) {
  if (!mouth) return;
  const amount = Math.max(0, Math.min(1, openAmount));
  mouth.style.setProperty("--mouth-open", amount.toFixed(3));
  mouth.classList.toggle("mouth-open", amount > 0.12);
}

function setupAudioAnalyser() {
  if (analyser) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext = new AudioContextClass();
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 1024;
  analyser.smoothingTimeConstant = 0.72;
  audioSource = audioContext.createMediaElementSource(music);
  audioSource.connect(analyser);
  analyser.connect(audioContext.destination);
}

function startMusicMouthAnimation() {
  if (!analyser || audioFrame) return;
  const animate = () => {
    audioFrame = requestAnimationFrame(animate);
    if (music.paused || music.ended) {
      setMouth(0);
      cancelAnimationFrame(audioFrame);
      audioFrame = 0;
      return;
    }
    analyser.getByteTimeDomainData(waveform);
    let sum = 0;
    for (let i = 0; i < waveform.length; i++) {
      const sample = (waveform[i] - 128) / 128;
      sum += sample * sample;
    }
    const rms = Math.sqrt(sum / waveform.length);
    const energy = Math.max(0, Math.min(1, (rms - 0.012) * 10.5));
    const pulse = energy > 0.045 ? 0.18 + energy * 0.82 : 0;
    const dialogueBoost = performance.now() < speakingUntil ? 0.42 : 0;
    setMouth(Math.max(pulse, dialogueBoost));
  };
  animate();
}

async function playMusic() {
  try {
    setupAudioAnalyser();
    if (audioContext && audioContext.state === "suspended") await audioContext.resume();
    music.volume = 0.72;
    music.muted = false;
    await music.play();
    setMusicState(true);
    startMusicMouthAnimation();
  } catch (error) {
    setMusicState(false);
    musicLabel.textContent = "点此播放音乐";
    console.error("Unable to start background music:", error);
  }
}

function pauseMusic() {
  music.pause();
  setMouth(0);
  setMusicState(false);
}

function animateMouth(duration = 1500) {
  speakingUntil = performance.now() + duration;
  if (!analyser || music.paused) {
    clearInterval(speechTimer);
    let open = false;
    speechTimer = window.setInterval(() => {
      open = !open;
      setMouth(open ? 0.72 : 0.08);
    }, 150);
    window.setTimeout(() => {
      clearInterval(speechTimer);
      if (music.paused) setMouth(0);
    }, duration);
  }
}

function speakCurrentLine() {
  speechBubble.textContent = dialogue[dialogueIndex];
  lineCount.textContent = `${String(dialogueIndex + 1).padStart(2, "0")} / ${String(dialogue.length).padStart(2, "0")}`;
  animateMouth(Math.max(1100, dialogue[dialogueIndex].length * 65));
}

musicToggle.addEventListener("click", () => {
  if (music.paused) playMusic();
  else pauseMusic();
});
music.addEventListener("playing", () => {
  setMusicState(true);
  startMusicMouthAnimation();
});
music.addEventListener("pause", () => {
  setMusicState(false);
  setMouth(0);
});
music.addEventListener("ended", () => setMouth(0));
music.addEventListener("error", () => {
  setMusicState(false);
  musicLabel.textContent = "找不到音乐文件";
});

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

setMusicState(false);
setMouth(0);
