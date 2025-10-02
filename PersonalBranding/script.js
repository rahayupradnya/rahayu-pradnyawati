// Animasi scroll muncul
const elements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// Logo muncul di navbar saat scroll ke bawah
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 150) {
    navbar.classList.add("show-logo");
  } else {
    navbar.classList.remove("show-logo");
  }
});

// Cursor trace elegan
document.addEventListener("mousemove", (e) => {
  const trace = document.createElement("span");
  trace.className = "cursor-trace";
  trace.style.left = `${e.pageX}px`;
  trace.style.top = `${e.pageY}px`;
  document.body.appendChild(trace);

  setTimeout(() => trace.remove(), 700);
});

// Efek tombol interaktif (pop-up sedikit)
const btn = document.querySelector(".btn");
btn.addEventListener("mousemove", (e) => {
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const moveX = ((x / rect.width) - 0.5) * 10; // rotasi ±5deg
  const moveY = ((y / rect.height) - 0.5) * 10;

  btn.style.transform = `rotateX(${-moveY}deg) rotateY(${moveX}deg) scale(1.05)`;
});

btn.addEventListener("mouseleave", () => {
  btn.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
});

function scrollHobby(direction) {
  const grid = document.getElementById("hobbyGrid");
  const scrollAmount = grid.clientWidth;
  grid.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
