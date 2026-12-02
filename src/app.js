// CampusCraft 2.0
// Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
  console.log("CampusCraft 2.0 Loaded Successfully");

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
