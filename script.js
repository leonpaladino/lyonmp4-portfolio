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

document.querySelectorAll(".project-preview[data-video]").forEach((preview) => {
  preview.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const player = document.createElement("iframe");
    player.className = "project-player";
    player.src = "https://www.youtube.com/embed/" + preview.dataset.video + "?autoplay=1&playsinline=1";
    player.title = preview.getAttribute("aria-label");
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    preview.replaceWith(player);
    player.focus();
  });
});
