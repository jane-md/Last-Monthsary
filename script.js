document.addEventListener("DOMContentLoaded", () => {

  const music1 = document.getElementById("music1");
  const music2 = document.getElementById("music2");
  const memories = document.getElementById("memories");
  const overlay = document.getElementById("overlay");

  let current = 1;

  function playMusic() {
  if (current === 1) {
    music2.pause();
    music2.currentTime = 0;

    music1.play().catch(() => {});

    music1.onended = () => {
      current = 2;
      playMusic();
    };

  } else {
    music1.pause();
    music1.currentTime = 0;

    music2.play().catch(() => {});

    music2.onended = () => {
      current = 1;
      playMusic();
    };
  }
}

  window.revealMemory = function () {

  // 🔥 unlock both audios
  music1.play().then(() => {
    music1.pause();
    music1.currentTime = 0;

    music2.play().then(() => {
      music2.pause();
      music2.currentTime = 0;

      // now safe to start your loop
      playMusic();
    });
  });

  overlay.classList.add("show");

  setTimeout(() => {
    overlay.classList.remove("show");

    memories.scrollIntoView({
      behavior: "smooth"
    });

    revealOnScroll();
  }, 1200);
};

  function revealOnScroll() {
    const elements = document.querySelectorAll(".fade");

    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("show");
      }, index * 150);
    });
  }

  window.addEventListener("scroll", revealOnScroll);

});

const slides = document.querySelectorAll(".chat-slide");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let index = 0;

function typeMessage(element, text, speed = 25) {
  let i = 0;
  element.textContent = "";

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;

      element.scrollTop = element.scrollHeight;

      setTimeout(typing, speed);
    }
  }

  typing();
}

function showSlide(i) {
  slides.forEach(s => s.classList.remove("active"));

  const current = slides[i];
  current.classList.add("active");

  const bubble = current.querySelector(".typing");
  const text = bubble.getAttribute("data-text");

  typeMessage(bubble, text, 32); // 🔥 slow typing
}

nextBtn.onclick = () => {
  if (index < slides.length - 1) {
    index++;
    showSlide(index);
  }
};

prevBtn.onclick = () => {
  if (index > 0) {
    index--;
    showSlide(index);
  }
};

// first load
showSlide(index);

const carousel = document.querySelector(".carousel");
const hint = document.querySelector(".scroll-hint");

carousel.addEventListener("scroll", () => {
  hint.style.opacity = "0";
});
