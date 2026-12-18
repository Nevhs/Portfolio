(function () {
  "use strict";

  // Keep the footer year current.
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Highlight the navbar link of the section currently on screen.
  var links = document.querySelectorAll('.links a[href^="#"]:not(.cta)');
  if (!("IntersectionObserver" in window) || !links.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  links.forEach(function (a) {
    var section = document.querySelector(a.getAttribute("href"));
    if (section) observer.observe(section);
  });
})();
