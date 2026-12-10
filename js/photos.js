/* Kantong foto: otomatis menampilkan foto yang ada, menyembunyikan yang belum ada.
   Penamaan: lihat CARA-UPLOAD.txt di folder assets/about dan assets/kegiatan. */
(() => {
  document.querySelectorAll("[data-pocket]").forEach((box) => {
    const base = box.dataset.pocket;
    const n = parseInt(box.dataset.max, 10) || 3;
    const label = box.closest(".exp-card")?.querySelector("h3")?.textContent.trim() || "Foto Salsabila";
    const tasks = [];
    for (let i = 1; i <= n; i++) {
      const src = `${base}-${i}.jpg`;
      tasks.push(new Promise((ok) => {
        const im = new Image();
        im.onload = () => ok(src);
        im.onerror = () => ok(null);
        im.src = src;
      }));
    }
    Promise.all(tasks).then((r) => {
      const found = r.filter(Boolean);
      if (!found.length) { box.remove(); return; }
      found.forEach((src, i) => {
        const f = document.createElement("figure");
        const img = document.createElement("img");
        img.src = src;
        img.loading = "lazy";
        img.alt = `${label}, foto ${i + 1}`;
        f.tabIndex = 0;
        f.appendChild(img);
        box.appendChild(f);
      });
    });
  });

  const open = (img) => {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = "<figure><img alt=\"\"></figure>";
    const big = box.querySelector("img");
    big.src = img.src;
    big.alt = img.alt;
    const esc = (e) => { if (e.key === "Escape") close(); };
    const close = () => { box.remove(); removeEventListener("keydown", esc); };
    box.addEventListener("click", close);
    addEventListener("keydown", esc);
    document.body.appendChild(box);
  };
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".photo-pocket figure");
    if (f) return open(f.querySelector("img"));
    const t = e.target.closest(".cert-thumb");
    if (t) open(t);
  });
  document.addEventListener("keydown", (e) => {
    const f = e.target.closest?.(".photo-pocket figure");
    if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(f.querySelector("img")); }
  });
})();
