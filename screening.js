const screen = document.querySelector("#screen");
const caption = document.querySelector("#clip-prompt");
const clips = document.querySelectorAll(".clip");

for (const clip of clips) {
  clip.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!clip.hasAttribute("aria-current")) {
      for (const item of clips) item.removeAttribute("aria-current");
      clip.setAttribute("aria-current", "true");
      screen.poster = clip.querySelector("img").src;
      screen.src = clip.href;
      caption.textContent = "“" + clip.dataset.prompt + "”";
    }
    if (screen.getBoundingClientRect().top < 0) {
      screen.scrollIntoView({block: "center"});
    }
    screen.focus({preventScroll: true});
    screen.play().catch(() => {
      // The native controls remain available if the browser declines playback.
    });
  });
}
