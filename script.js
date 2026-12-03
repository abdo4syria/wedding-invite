(function () {
  const envelope = document.getElementById("envelope");
  const isOpen = () => envelope.classList.contains("open");

  function toggle(open) {
    if (open === undefined) {
      open = !isOpen();
    }
    if (open) {
      envelope.classList.add("open");
      envelope.setAttribute("aria-expanded", "true");
    } else {
      envelope.classList.remove("open");
      envelope.setAttribute("aria-expanded", "false");
    }
  }

  // click or tap
  envelope.addEventListener("click", () => toggle());

  // keyboard accessibility (Enter / Space)
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });

  // small entrance flourish: pulse the hint a few times then keep it gentle
  const hint = document.querySelector(".open-hint");
  if (hint) {
    setTimeout(() => {
      hint.style.animation = "pulseHint 3s infinite";
    }, 800);
  }
})();
