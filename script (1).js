const $ = id => document.getElementById(id);

// Mobile menu
$("menuBtn").addEventListener("click", () => {
  const open = $("menu").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
document.querySelectorAll("#menu a").forEach(a =>
  a.addEventListener("click", () => $("menu").classList.remove("open")));

// Dark mode
$("themeBtn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  $("themeBtn").textContent = dark ? "Light mode" : "Dark mode";
});

// Project filter
const filters = document.querySelectorAll(".filters button");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.classList.toggle("active", b === btn));
  document.querySelectorAll("article").forEach(card => {
    const f = btn.dataset.filter;
    card.classList.toggle("hidden", f !== "all" && card.dataset.type !== f);
  });
}));

// Contact form validation (demo: nothing is sent)
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("name").value.trim();
  const email = $("email").value.trim();
  const message = $("message").value.trim();
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    $("status").textContent = "Please enter your name, a valid email and a message.";
    return;
  }
  $("status").textContent = `Thanks, ${name}. Your message looks good (demo form, not sent).`;
  e.target.reset();
});

$("year").textContent = new Date().getFullYear();
