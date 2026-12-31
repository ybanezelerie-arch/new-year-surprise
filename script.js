const screens = document.querySelectorAll(".screen");
const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const closeModalButton = document.getElementById("closeModal");

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
}
document.getElementById("openEnvelope").addEventListener("click", () => {
  const envelope = document.getElementById("openEnvelope");
  envelope.animate([{transform:"scale(1)"},{transform:"scale(1.08) rotate(-2deg)"},{transform:"scale(.2) translateY(-120px)",opacity:0}],{duration:650,easing:"ease-in",fill:"forwards"});
  setTimeout(() => showScreen("home"), 500);
});
document.getElementById("replayIntro").addEventListener("click", () => {
  const envelope = document.getElementById("openEnvelope");
  envelope.getAnimations().forEach(a => a.cancel());
  envelope.style.opacity = "";
  envelope.style.transform = "";
  showScreen("welcome");
});

function openPanel(name) {
  const template = document.getElementById(name + "Template");
  if (!template) return;
  modalContent.replaceChildren(template.content.cloneNode(true));

// Apply a different background theme to each popup
const modal = backdrop.querySelector(".modal");

modal.classList.remove(
  "modal-letter",
  "modal-memories",
  "modal-flower",
  "modal-song"
);

modal.classList.add("modal-" + name);

backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  if (name === "memories") setupMemoryUpload();
  if (name === "song") {
    const audio = document.getElementById("ourSong");
    audio.addEventListener("error", () => {
      audio.title = "Add your audio file at assets/music/our-song.mp3";
    }, {once:true});
  }
}
document.querySelectorAll(".gift-card").forEach(card => {
  card.addEventListener("click", () => openPanel(card.dataset.panel));
});
function closePanel() {
  backdrop.hidden = true;
  document.body.style.overflow = "";
  const audio = modalContent.querySelector("audio");
  if (audio) audio.pause();
}
closeModalButton.addEventListener("click", closePanel);
backdrop.addEventListener("click", event => { if (event.target === backdrop) closePanel(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !backdrop.hidden) closePanel(); });

function setupMemoryUpload() {
  const input = document.getElementById("memoryUpload");
  const grid = document.getElementById("memoryGrid");
  input.addEventListener("change", () => {
    [...input.files].forEach(file => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      const image = document.createElement("img");
      image.className = "memory-photo";
      image.src = url;
      image.alt = file.name || "A memory";
      grid.appendChild(image);
    });
  });
}

// Lightweight decorative confetti.
const confetti = document.getElementById("confetti");
const colors = ["#f6d77c","#e84b67","#66d9ed","#a78bfa","#f5f0d2"];
for (let i=0;i<55;i++) {
  const piece = document.createElement("i");
  piece.className = "confetti";
  piece.style.left = Math.random()*100+"%";
  piece.style.setProperty("--c", colors[i%colors.length]);
  piece.style.setProperty("--d", (7+Math.random()*11)+"s");
  piece.style.setProperty("--delay", (-Math.random()*16)+"s");
  piece.style.setProperty("--drift", (Math.random()*150-75)+"px");
  confetti.appendChild(piece);
}

// Canvas fireworks.
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let width, height, particles = [];
function resizeCanvas(){ width=canvas.width=window.innerWidth*devicePixelRatio; height=canvas.height=window.innerHeight*devicePixelRatio; }
window.addEventListener("resize",resizeCanvas); resizeCanvas();
function burst(x,y){
  const hue = [0, 35, 55, 120, 190, 210, 275, 310, 340][Math.floor(Math.random()*9)];
  for(let i=0;i<100;i++){
    const angle=Math.random()*Math.PI*2, speed=1.8+Math.random()*4.5;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:55+Math.random()*25,max:80,hue});
  }
}
let lastBurst=0;
function animate(now){
  
  ctx.clearRect(0,0,width,height);
  if(now-lastBurst>1050){burst((.15+Math.random()*.7)*width,(.12+Math.random()*.42)*height);lastBurst=now;}
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx*devicePixelRatio;p.y+=p.vy*devicePixelRatio;p.vy+=.012*devicePixelRatio;p.vx*=.99;p.life--;
    ctx.beginPath();ctx.arc(p.x,p.y,1.6*devicePixelRatio,0,Math.PI*2);
    ctx.fillStyle=`hsla(${p.hue},95%,72%,${p.life/p.max})`;ctx.fill();
  });
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

// Twinkling stars layered into the night-sky background.
const starfield = document.getElementById("starfield");
for (let i = 0; i < 220; i++) {
  const star = document.createElement("i");
  star.className = "star";
  star.style.left = (Math.random() * 100) + "%";
  star.style.top = (Math.random() * 100) + "%";
  star.style.setProperty("--size", (1 + Math.random() * 2.5) + "px");
  star.style.setProperty("--twinkle", (1.5 + Math.random() * 3.5) + "s");
  star.style.setProperty("--delay", (-Math.random() * 5) + "s");
  starfield.appendChild(star);
}
// Keep gift icon colors after clicking
document.querySelectorAll(".gift-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.add("is-selected");
  });
});
