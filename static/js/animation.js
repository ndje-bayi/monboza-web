(function () {
  "use strict";

  function isLogoElement(element) {
    if (!(element instanceof Element)) return false;
    if (element.matches("svg[aria-label='MonBoza mark'], svg[aria-label='MonBoza']")) return true;
    if (element.querySelector("title")?.textContent?.trim() === "MonBoza") return true;
    return false;
  }

  window.animateMonBozaLogos = function animateMonBozaLogos(duration = 3000) {

    const logos = Array.from(document.querySelectorAll("svg, img, [class*='logo'], [id*='logo']"))
      .filter(isLogoElement);

    logos.forEach((logo) => {
      logo.classList.add("monboza-wip");

      const svgParts = logo.querySelectorAll?.("circle, path, line") || [];

      svgParts.forEach((part, index) => {
        part.animate(
          [
            { opacity: .45, filter: "saturate(.7)" },
            { opacity: 1, filter: "saturate(1.25)", offset: .5 },
            { opacity: .45, filter: "saturate(.7)" }
          ],
          { duration: 900, delay: index * 35, iterations: Math.max(1, Math.ceil(duration / 900)) }
        );
      });

      window.setTimeout(() => logo.classList.remove("monboza-wip"), duration);
    });

    return logos;
  };

  // Example: animate MonBoza logos for 5 seconds after the page loads.
  // window.addEventListener("DOMContentLoaded", () => {
  //   window.animateMonBozaLogos(5000);
  // });
})();

window.addEventListener("DOMContentLoaded", () => {
  const animateWhileLoading = () => {
    if (document.readyState !== "complete") {
      window.animateMonBozaLogos(4500);
      window.setTimeout(animateWhileLoading, 4500);
    }
  };

  animateWhileLoading();
});
