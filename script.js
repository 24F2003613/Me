const root = document.body;
const toggle = document.getElementById("themeToggle");
const year = document.getElementById("year");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  root.classList.add("light");
}

const setToggleLabel = () => {
  const isLight = root.classList.contains("light");
  toggle.querySelector("span").textContent = isLight ? "Dark" : "Light";
};

setToggleLabel();

toggle.addEventListener("click", () => {
  root.classList.toggle("light");
  localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");
  setToggleLabel();
});

year.textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.14,
  }
);

document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];

const markActive = () => {
  const y = window.scrollY + window.innerHeight * 0.3;
  let current = "";

  for (const section of sections) {
    if (y >= section.offsetTop) {
      current = section.id;
    }
  }

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", active);
  });
};

markActive();
window.addEventListener("scroll", markActive, { passive: true });
