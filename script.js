// Lightbox for every link marked data-lightbox (gallery, floor plan, feature photos).
(() => {
  const links = [...document.querySelectorAll("a[data-lightbox]")];
  const box = document.getElementById("lightbox");
  if (!links.length || !box || !box.showModal) return;
  const img = box.querySelector("img");
  const cap = box.querySelector("p");
  let i = 0;

  const show = (n) => {
    i = (n + links.length) % links.length;
    const a = links[i];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img")?.alt || "";
    cap.textContent = `${a.dataset.caption || img.alt}  ·  ${i + 1} / ${links.length}`;
  };

  links.forEach((a, n) => a.addEventListener("click", (e) => {
    e.preventDefault();
    show(n);
    box.showModal();
  }));
  box.querySelector(".lb-close").onclick = () => box.close();
  box.querySelector(".lb-prev").onclick = () => show(i - 1);
  box.querySelector(".lb-next").onclick = () => show(i + 1);
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });

  // Swipe on phones
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();

// FAQ: keep only one answer open at a time (fallback for older browsers)
document.querySelectorAll('details[name="faq"]').forEach((d, _, all) => {
  d.addEventListener("toggle", () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  });
});

// Language selector: open the other language at the section you are reading; close the menu on outside click
document.querySelectorAll("a[data-lang]").forEach((a) => a.addEventListener("click", () => {
  const cur = [...document.querySelectorAll("main section[id]")].filter((s) => s.getBoundingClientRect().top <= 120).pop();
  a.href = a.pathname + (cur && cur.id !== "top" ? "#" + cur.id : "");
}));
document.addEventListener("click", (e) => {
  document.querySelectorAll("details.lang-menu[open]").forEach((d) => { if (!d.contains(e.target)) d.open = false; });
});
