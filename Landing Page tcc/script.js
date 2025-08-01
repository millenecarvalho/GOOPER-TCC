// Smooth scroll for internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Scroll animation: add/remove 'ativo' class based on scroll position
function animarScroll() {
  const elementos = document.querySelectorAll('[data-animar]');
  const windowTop = window.scrollY + window.innerHeight * 0.85;

  elementos.forEach(el => {
    if (windowTop > el.offsetTop) {
      el.classList.add('ativo');
    } else {
      el.classList.remove('ativo');
    }
  });
}
window.addEventListener('scroll', animarScroll);
animarScroll();

// Navbar color change on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Button hover scale effect
const botao = document.querySelector('.botao');
if (botao) {
  botao.addEventListener('mouseover', () => {
    botao.style.transform = 'scale(1.1)';
  });

  botao.addEventListener('mouseout', () => {
    botao.style.transform = 'scale(1)';
  });
}

// Slider functionality
let currentSlide = 0;
const sliderTrack = document.getElementById('sliderTrack');
const slides = document.querySelectorAll('.card-personagem');
const totalSlides = slides.length;
const pagination = document.getElementById('pagination');

function createPagination() {
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    dot.addEventListener('click', () => {
      currentSlide = i;
      updateSlider();
    });
    pagination.appendChild(dot);
  }
}

function updatePagination() {
  const dots = pagination.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[currentSlide]) {
    dots[currentSlide].classList.add('active');
  }
}

function updateSlider() {
  const slideWidth = slides[0].clientWidth;
  sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
  updatePagination();
}

function nextSlide() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    updateSlider();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlider();
  }
}

window.addEventListener('resize', updateSlider);

window.addEventListener('load', () => {
  createPagination();
  updateSlider();
});

// Expose next/prev functions globally for buttons to access
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
