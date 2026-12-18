// Keep both versions on the same scroll position with the original RakTrack and RakBox.
window.addEventListener("load", async () => {
  await document.fonts.ready;
  // Wait for hydration before adding the switch. Still allow the CSS preview without WebGL.
  for (let i = 0; i < 100 && !window.__solusi?.ready; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  const shelf = document.querySelector(".etalase");
  const controls = document.createElement("div");
  controls.className = "rak-review";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Tampilan rak");
  const show = (css) => {
    shelf.classList.toggle("rak-css", css);
    for (const button of controls.children) {
      button.setAttribute(
        "aria-pressed",
        String((button.value === "css") === css),
      );
    }
    window.__solusi?.render();
  };
  for (const [value, label] of [
    ["3d", "3D asli"],
    ["css", "HTML/CSS"],
  ]) {
    const button = document.createElement("button");
    button.disabled = value === "3d" && !window.__solusi?.ready;
    button.textContent = button.disabled ? "3D tidak aktif" : label;
    button.value = value;
    button.onclick = () => show(value === "css");
    controls.append(button);
  }
  shelf.append(controls);
  show(
    !window.__solusi?.ready ||
      new URLSearchParams(location.search).get("rak") !== "3d",
  );
  window.scrollBy({
    top: shelf.querySelector(".tier").getBoundingClientRect().top - 170,
    behavior: "instant",
  });
});
