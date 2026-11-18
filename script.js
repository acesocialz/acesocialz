// AceSocialz — small interactions, no dependencies.
(function () {
  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  // Edit-style picker: swaps the grade applied to the gallery
  var gallery = document.querySelector(".looks__gallery");
  document.querySelectorAll('input[name="look"]').forEach(function (input) {
    input.addEventListener("change", function () {
      if (input.checked && gallery) gallery.setAttribute("data-look", input.value);
    });
  });

  // Copy email
  var copyBtn = document.querySelector("[data-copy]");
  var status = document.querySelector(".copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy");
      var done = function (msg) {
        if (status) status.textContent = msg;
        copyBtn.textContent = msg === "Copied" ? "Copied" : "Copy email";
        setTimeout(function () {
          copyBtn.textContent = "Copy email";
          if (status) status.textContent = "";
        }, 2200);
      };
      try {
        navigator.clipboard.writeText(text).then(
          function () { done("Copied"); },
          function () { done("Couldn’t copy — select the address instead"); }
        );
      } catch (err) {
        done("Couldn’t copy — select the address instead");
      }
    });
  }

  // Footer year
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
