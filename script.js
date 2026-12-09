const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
if (motion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}

const discordName = "leonpaladino_";
document.querySelector("#discord").addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(discordName);
    status.textContent = "Copied " + discordName;
  } catch {
    status.textContent = discordName;
  }
});
