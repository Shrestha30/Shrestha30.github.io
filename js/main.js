document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the sidebar link for the section on screen
const links = {};
document.querySelectorAll('.menu a[href^="#"]').forEach(a => (links[a.getAttribute("href").slice(1)] = a));
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting && links[e.target.id]) {
    Object.values(links).forEach(a => a.classList.remove("active"));
    links[e.target.id].classList.add("active");
  }
}), { rootMargin: "-20% 0px -70% 0px" });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
