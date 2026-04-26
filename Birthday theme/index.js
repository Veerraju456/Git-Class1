for (let i = 0; i < 10; i++) {
  let b = document.createElement("div");
  b.className = "balloon";
  b.style.left = Math.random() * 100 + "vw";
  b.style.background = ["red","blue","green","orange","purple"][i%5];
  b.style.animationDuration = (5 + Math.random()*5) + "s";
  document.body.appendChild(b);
}


//<!-- 🎊 Confetti -->

for (let i = 0; i < 50; i++) {
  let c = document.createElement("div");
  c.className = "confetti";
  c.style.left = Math.random() * 100 + "vw";
  c.style.background = ["#ff4d6d","#ffd166","#06d6a0","#118ab2"][i%4];
  c.style.animationDuration = (3 + Math.random()*3) + "s";
  document.body.appendChild(c);
}


setInterval(() => {
  let heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.fontSize = "20px";
  heart.style.animation = "floatUp 4s linear";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}, 500);


function changeWish() {
  document.getElementById("message").innerHTML =
    "Happy Birthday Thalli ❤️<br>" +
    "Always keep smiling 🌈<br>" +
    "Lots of love from Babai 💕";

    document.getElementById("wishBtn").style.display="none";
}