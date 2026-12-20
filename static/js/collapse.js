// Collapsible category sections: each toggle button controls its section body.
document.querySelectorAll("[data-collapsible]").forEach((section) => {
  const button = section.querySelector(".toggle");
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    section.classList.toggle("is-collapsed", open);
  });
});