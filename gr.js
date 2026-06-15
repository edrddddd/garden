function scaleLayout() {
    const designWidth = 1440;
    const screenWidth = window.innerWidth;
    const wrapper = document.getElementById("scale-wrapper");
    if (screenWidth > 768) {
        const scale = screenWidth / designWidth;
        wrapper.style.transform = `scale(${scale})`;
        wrapper.style.transformOrigin = "top center";
        const realHeight = wrapper.scrollHeight * scale;
        document.body.style.height = realHeight + "px";
    } else {
        wrapper.style.transform = "none";
        document.body.style.height = "auto";
    }
}
window.onload = scaleLayout;
window.onresize = scaleLayout;
// btn
const btnTop = document.getElementById("btn-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        btnTop.classList.add("show");
    } else {
        btnTop.classList.remove("show");
    }
});

btnTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// anim
const sections = document.querySelectorAll(".section-anim");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

sections.forEach(section => observer.observe(section));
// 
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("open");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
  });
});

document.addEventListener("click", (e) => {
  if (
    navMenu.classList.contains("open") &&
    !navMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
  }
});