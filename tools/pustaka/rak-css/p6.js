// The A/B controls are only injected into the local preview. Keep the real links and scroll track.
window.addEventListener("load", async () => {
  await document.fonts.ready;
  const shelf = document.querySelector(".rak-buku");
  const root = shelf.closest(".pustaka-page");
  const en = location.pathname.startsWith("/en/");
  const controls = document.createElement("div");
  controls.className = "p6-controls";
  controls.setAttribute("role", "group");
  controls.setAttribute(
    "aria-label",
    en ? "Book shelf appearance" : "Tampilan rak buku",
  );
  const hasWorld = () => root.classList.contains("pustaka-world-ready");
  function show(mode) {
    document.body.dataset.p6 = mode;
    for (const button of controls.children) {
      button.setAttribute("aria-pressed", String(button.value === mode));
      button.disabled = button.value === "3d" && !hasWorld();
    }
    if (hasWorld()) window.__pustaka?.render();
  }
  for (const [value, label] of [
    ["3d", en ? "Original 3D" : "3D asli"],
    ["css", "HTML/CSS"],
  ]) {
    const button = document.createElement("button");
    button.textContent = label;
    button.type = "button";
    button.value = value;
    button.onmousedown = (e) => e.preventDefault();
    button.onclick = () => show(value);
    controls.append(button);
  }
  const initial =
    new URLSearchParams(location.search).get("rak") === "3d" ? "3d" : "css";
  let ready = hasWorld();
  new MutationObserver(() => {
    if (ready === hasWorld()) return;
    ready = hasWorld();
    show(ready ? initial : "css");
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  // Never insert children into the React tree while it hydrates.
  document.body.append(controls);
  const room = shelf.querySelector(".room");
  new ResizeObserver(() => {
    const bounds = room.getBoundingClientRect();
    controls.hidden = !bounds.height;
    controls.style.top = scrollY + bounds.bottom - 30 + "px";
  }).observe(document.body);
  show(ready ? initial : "css");
  const scrollToShelf = () =>
    window.scrollBy({
      top:
        shelf.querySelector(".tier").getBoundingClientRect().top -
        Math.min(162, Math.max(80, innerHeight - 430)),
      behavior: "instant",
    });
  if (!location.hash || location.hash === "#rak") scrollToShelf();
  // A display:contents wrapper does not itself have a scroll target in all browsers.
  root
    .querySelector('a[href="#rak"]')
    .addEventListener("click", () => requestAnimationFrame(scrollToShelf));
});
