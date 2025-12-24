const titleText = "💙";
let index = 0;

function typeTitle() {
  if (index < titleText.length) {
    document.getElementById("title").innerHTML += titleText.charAt(index);
    index++;
    setTimeout(typeTitle, 180);
  } else {
    showContent();
  }
}

function showContent() {
  setTimeout(() => {
    document.getElementById("photo").style.opacity = 1;
    document.getElementById("photo").style.transform = "scale(1)";
    document.getElementById("text").style.opacity = 1;
  }, 600);
}

function start() {
  document.getElementById("overlay").style.display = "none";
  const music = document.getElementById("music");
  music.volume = 0.6;
  music.play();
  typeTitle();
}
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "💙";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  heart.style.fontSize = (14 + Math.random() * 10) + "px";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

// sürekli kalp üret
setInterval(createHeart, 500);