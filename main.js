// main.js: runs on every page. It opens and closes the menu on small phone screens.

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("open");                 // add or remove the "open" class
  const isOpen = navLinks.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);  // tells screen readers if the menu is open
});
