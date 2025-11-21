// Smooth scroll
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });

    // Set active
    document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
  });
});
