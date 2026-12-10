(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Theme Toggle ----------
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("salsa-cv-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("salsa-cv-theme", next);
    showToast(`Tema diubah ke ${next === "dark" ? "Dark" : "Light"} Mode`);
  });

  // ---------- 2. Mobile Navigation ----------
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- 3. Scroll Spy & Reveal ----------
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  const revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ---------- 4. Rotating Hero Role ----------
  const roleEl = document.getElementById("rotating-role");
  const roles = [
    "Telecommunication Engineering · FTTH Geospatial Design · IoT & Systems",
    "Ex-Intern Survey Design Inventory @ PT Telkom Akses Semarang",
    "CCNA Certified · 3x Organizational Secretary"
  ];
  let roleIdx = 0;

  if (roleEl && !reducedMotion) {
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      roleEl.style.opacity = "0";
      setTimeout(() => {
        roleEl.textContent = roles[roleIdx];
        roleEl.style.opacity = "1";
      }, 220);
    }, 4200);
  }

  // ---------- 5. Optical Fiber Wave Canvas ----------
  const canvas = document.getElementById("fiber-canvas");
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    let phase = 0;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    resize();

    const fibers = [
      { amp: 46, freq: 0.0032, speed: 0.015, yOffset: 0.25 },
      { amp: 64, freq: 0.0024, speed: 0.011, yOffset: 0.52 },
      { amp: 38, freq: 0.0041, speed: 0.018, yOffset: 0.78 }
    ];

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = root.getAttribute("data-theme") === "dark";

      fibers.forEach((f, idx) => {
        ctx.beginPath();
        const baseY = canvas.height * f.yOffset;
        for (let x = 0; x <= canvas.width; x += 18) {
          const y = baseY + Math.sin(x * f.freq + phase * (idx + 1) * 0.65) * f.amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isDark
          ? idx % 2 === 0
            ? "rgba(244, 114, 182, 0.16)"
            : "rgba(167, 139, 250, 0.14)"
          : idx % 2 === 0
            ? "rgba(190, 24, 93, 0.11)"
            : "rgba(124, 58, 237, 0.1)";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Moving optical pulse dot along each fiber path
        const pulseX = ((phase * 140 * (idx + 1) * 0.55) % (canvas.width + 80)) - 40;
        const pulseY = baseY + Math.sin(pulseX * f.freq + phase * (idx + 1) * 0.65) * f.amp;
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "rgba(244, 114, 182, 0.55)" : "rgba(190, 24, 93, 0.45)";
        ctx.fill();
      });

      phase += 0.016;
      requestAnimationFrame(draw);
    }

    draw();
  }

  // ---------- 6. Skills & Experience Filtering ----------
  function setupFilter(btnAttr, cardSelector, catAttr) {
    const buttons = document.querySelectorAll(`[${btnAttr}]`);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute(btnAttr);
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute(catAttr) === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  setupFilter("data-skill-filter", ".skill-card", "data-skill-category");
  setupFilter("data-exp-filter", ".exp-card", "data-exp-category");

  // ---------- 7. Detail Modal (Projects & Certificates) ----------
  const detailMap = {
    "ftth-bandungan": {
      tag: "MAGANG INDUSTRI // PT TELKOM AKSES SEMARANG",
      title: "Desain Jaringan FTTH Geospasial — Studi Area Bandungan",
      summary:
        "Proyek desain jaringan akses fiber optik berbasis geospasial selama magang di divisi Survey Design Inventory (SDI) PT Telkom Akses Semarang.",
      points: [
        "Menetapkan microdemand cluster dan merancang jalur kabel distribusi dari STO hingga penempatan ODP menggunakan Google Earth Pro.",
        "Menyediakan data koordinat dan file KML bagi teknisi lapangan serta membantu penentuan titik putus jaringan saat terjadi gangguan.",
        "Memverifikasi serta memperbarui data inventaris jaringan pada Oracle UIM dan Mancore agar akurat dengan kondisi lapangan."
      ],
      pills: ["FTTH", "Google Earth Pro", "KML", "Oracle UIM", "Mancore"]
    },
    "computer-net": {
      tag: "PROYEK AKADEMIK // POLITEKNIK NEGERI SEMARANG",
      title: "Project Perancangan Jaringan Komputer",
      summary:
        "Perancangan arsitektur jaringan komputer terstruktur untuk memenuhi kebutuhan konektivitas, efisiensi routing, dan keandalan layanan.",
      points: [
        "Menyusun topologi jaringan serta pembagian blok pengalamatan IP yang terstruktur.",
        "Mengaplikasikan prinsip desain, instalasi, pemeliharaan, dan optimasi jaringan telekomunikasi.",
        "Menghasilkan dokumentasi perancangan jaringan yang sistematis."
      ],
      pills: ["Perancangan Jaringan", "Optimasi Jaringan", "CCNA Principles"]
    },
    "pmw-2025": {
      tag: "PENCAPAIAN // WIRAUSAHA MAHASISWA",
      title: "Lolos Pendanaan Program Mahasiswa Wirausaha (PMW) 2025",
      summary:
        "Meraih pendanaan Program Mahasiswa Wirausaha (PMW) tahun 2025 melalui proposal bisnis berbasis inovasi yang terencana dan siap diimplementasikan.",
      points: [
        "Menyusun rencana operasional, koordinasi tim, dan dokumentasi proposal secara rapi.",
        "Menawarkan solusi praktis dan efisien yang selaras dengan kebutuhan pengguna/industri."
      ],
      pills: ["PMW 2025", "Entrepreneurship", "Team Leadership"]
    },
    "digital-cv": {
      tag: "VIBE CODING // PERSONAL IDENTITY",
      title: "Personal Digital CV & Simulasi Link Budget FTTH",
      summary:
        "Website portofolio CV interaktif yang dikembangkan dengan metode Vibe Coding menggunakan HTML5, CSS3, dan JavaScript modern.",
      points: [
        "Menyajikan seluruh informasi profil, pendidikan, pengalaman magang & organisasi, proyek, sertifikasi, dan kontak secara responsif.",
        "Menghadirkan kalkulator interaktif Optical Link Budget FTTH untuk menghitung estimasi redaman jaringan serat optik."
      ],
      pills: ["HTML5", "CSS3", "JavaScript", "Vercel"]
    },
    "cert-ccna": {
      tag: "SERTIFIKASI // CISCO NETWORKING ACADEMY",
      title: "Cisco Networking Academy: CCNA",
      summary:
        "Sertifikasi kompetensi jaringan berstandar industri yang mencakup pengoperasian, konfigurasi, dan pemeliharaan jaringan enterprise.",
      points: [
        "Routing & Switching, VLAN, serta konektivitas antar-jaringan.",
        "Keamanan jaringan dasar, layanan IP, dan troubleshooting konektivitas."
      ],
      pills: ["CCNA", "Routing & Switching", "Network Security"]
    },
    "cert-itn": {
      tag: "SERTIFIKASI // CISCO NETWORKING ACADEMY",
      title: "Cisco Networking Academy: Introduction to Networks",
      summary:
        "Sertifikasi dasar arsitektur dan protokol jaringan komputer modern dari Cisco Networking Academy.",
      points: [
        "Memahami model OSI & TCP/IP, Ethernet switching, dan enkapsulasi data.",
        "Pengalamatan IPv4/IPv6, subnetting, dan konfigurasi perangkat jaringan dasar."
      ],
      pills: ["TCP/IP", "OSI Model", "IPv4/IPv6", "Subnetting"]
    },
    "cert-srwe": {
      tag: "SERTIFIKASI // CISCO NETWORKING ACADEMY",
      title: "Cisco Networking Academy: CCNA Switching, Routing, and Wireless Essentials",
      summary:
        "Kursus kedua dari tiga seri persiapan CCNA, diselesaikan di Politeknik Negeri Semarang (diterbitkan 26 Juni 2025, 70 jam pelajaran).",
      points: [
        "Konfigurasi switching: VLAN, trunking, STP, EtherChannel, dan routing antar-VLAN.",
        "Layanan dan keamanan jaringan: DHCP, FHRP, keamanan LAN, serta jaringan nirkabel (WLAN).",
        "Routing: konsep routing statis dan OSPF single-area."
      ],
      pills: ["VLAN", "STP", "EtherChannel", "OSPF", "WLAN"]
    }
  };

  const detailModal = document.getElementById("detail-modal");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalPoints = document.getElementById("modal-points");
  const modalPills = document.getElementById("modal-pills");

  function openModal(modalEl) {
    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = detailMap[btn.getAttribute("data-open-detail")];
      if (!item || !detailModal) return;

      modalTag.textContent = item.tag;
      modalTitle.textContent = item.title;
      modalSummary.textContent = item.summary;

      modalPoints.replaceChildren(
        ...item.points.map((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          return li;
        })
      );

      modalPills.replaceChildren(
        ...item.pills.map((pl) => {
          const span = document.createElement("span");
          span.className = "pill";
          span.textContent = pl;
          return span;
        })
      );

      openModal(detailModal);
    });
  });

  document.getElementById("close-detail-btn")?.addEventListener("click", () => closeModal(detailModal));

  // ---------- 8. FTTH Optical Link Budget Calculator ----------
  const ftthModal = document.getElementById("ftth-modal");
  const oltPowerInput = document.getElementById("olt-power");
  const fiberKmInput = document.getElementById("fiber-km");
  const splitterSelect = document.getElementById("splitter-ratio");
  const spliceInput = document.getElementById("splice-count");

  function calculateFtthBudget() {
    const tx = parseFloat(oltPowerInput.value) || 0;
    const km = Math.max(0, parseFloat(fiberKmInput.value) || 0);
    const splitterLoss = parseFloat(splitterSelect.value) || 0;
    const splices = Math.max(0, parseInt(spliceInput.value, 10) || 0);

    const fiberLoss = km * 0.35; // ~0.35 dB/km @ 1310nm
    const spliceAndConnLoss = splices * 0.1 + 2 * 0.5; // 0.1 dB/splice + 2 connectors @ 0.5 dB
    const totalLoss = fiberLoss + splitterLoss + spliceAndConnLoss;
    const rxPower = tx - totalLoss;

    const status = rxPower >= -25 ? "GOOD (Layak)" : rxPower >= -28 ? "MARGINAL" : "WEAK (Perlu Optimasi)";

    document.getElementById("res-fiber-loss").textContent = `${fiberLoss.toFixed(2)} dB`;
    document.getElementById("res-splitter-loss").textContent = `${splitterLoss.toFixed(2)} dB`;
    document.getElementById("res-conn-loss").textContent = `${spliceAndConnLoss.toFixed(2)} dB`;
    document.getElementById("res-total-loss").textContent = `${totalLoss.toFixed(2)} dB`;
    document.getElementById("res-rx-power").textContent = `${rxPower.toFixed(2)} dBm (${status})`;
  }

  function openFtthLab() {
    calculateFtthBudget();
    openModal(ftthModal);
  }

  document.getElementById("open-ftth-btn")?.addEventListener("click", openFtthLab);
  document.getElementById("hero-ftth-btn")?.addEventListener("click", openFtthLab);
  document.getElementById("close-ftth-btn")?.addEventListener("click", () => closeModal(ftthModal));

  [oltPowerInput, fiberKmInput, splitterSelect, spliceInput].forEach((el) => {
    el?.addEventListener("input", calculateFtthBudget);
    el?.addEventListener("change", calculateFtthBudget);
  });

  [detailModal, ftthModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [detailModal, ftthModal].forEach((m) => {
        if (m && !m.hidden) closeModal(m);
      });
    }
  });

  // ---------- 9. Copy Email & Contact Form ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.getElementById("copy-email-btn")?.addEventListener("click", async (e) => {
    const email = e.currentTarget.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email berhasil disalin!");
    } catch {
      showToast("Email: " + email);
    }
  });

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !subject || !message) {
      formFeedback.textContent = "Harap isi nama, subjek, dan pesan terlebih dahulu.";
      return;
    }

    const body = `Halo Salsabila,%0D%0A%0D%0ANama/Instansi: ${encodeURIComponent(name)}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:salsabilaathaniadewi3@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    formFeedback.textContent = "Membuka aplikasi email Anda...";
    showToast("Draft email siap dikirim!");
  });

  // ---------- 10. Footer Year ----------
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

(() => {
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });
})();

(() => {
  const info = {
    sto: ["STO: titik awal jaringan", "Sentral tempat jalur dimulai. Saya merancang jalur distribusi dari STO hingga titik ODP menggunakan Google Earth Pro."],
    odc: ["ODC: titik percabangan", "Kabinet yang membagi kabel utama ke beberapa area layanan. Ini bagian dari alur FTTH yang menjadi dasar perancangan jalur."],
    odp: ["ODP: titik layanan pelanggan", "Saya menentukan penempatan ODP berdasarkan microdemand cluster dan kondisi lapangan, lalu menyiapkan koordinat dan file KML untuk teknisi."],
    ont: ["ONT: perangkat di rumah pelanggan", "Ujung jaringan. Perkiraan daya terima di ONT bisa dihitung lewat kalkulator link budget di situs ini."]
  };
  const nodes = document.querySelectorAll(".node");
  const title = document.getElementById("topo-title");
  const text = document.getElementById("topo-text");
  if (!nodes.length || !title || !text) return;
  const pick = (n) => {
    nodes.forEach((x) => x.classList.toggle("active", x === n));
    const d = info[n.dataset.node];
    title.textContent = d[0];
    text.textContent = d[1];
  };
  nodes.forEach((n) => {
    n.addEventListener("click", () => pick(n));
    n.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(n); }
    });
  });
  pick(nodes[0]);
  document.querySelector("[data-open-ftth]")?.addEventListener("click", () => document.getElementById("open-ftth-btn")?.click());
})();

(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // stiker bisa diseret
  document.querySelectorAll("[data-drag]").forEach((el) => {
    let sx, sy, ox = 0, oy = 0, on = false;
    el.addEventListener("pointerdown", (e) => { on = true; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", (e) => {
      if (!on) return;
      el.style.setProperty("--dx", ox + e.clientX - sx + "px");
      el.style.setProperty("--dy", oy + e.clientY - sy + "px");
    });
    const end = (e) => { if (!on) return; on = false; ox += e.clientX - sx; oy += e.clientY - sy; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  });
  // angka menghitung saat terlihat
  const run = (el) => {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = to.toFixed(dec) + suf; return; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1400, 1), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));
  // garis pengalaman terisi saat scroll
  const stack = document.querySelector(".exp-stack");
  if (stack) {
    const upd = () => {
      const r = stack.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
      stack.style.setProperty("--p", reduce ? 1 : p);
    };
    addEventListener("scroll", upd, { passive: true });
    upd();
  }
  // galeri: sembunyikan foto yang belum ada, lightbox saat diklik
  const sec = document.querySelector("[data-gallery]");
  if (sec) {
    const check = () => { if (!sec.querySelector(".polaroid")) sec.hidden = true; };
    sec.querySelectorAll(".polaroid").forEach((f) => {
      const img = f.querySelector("img");
      const bad = () => { f.remove(); check(); };
      img.addEventListener("error", bad);
      if (img.complete && img.naturalWidth === 0) bad();
      f.addEventListener("click", () => {
        const box = document.createElement("div");
        box.className = "lightbox";
        box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>';
        box.querySelector("img").src = img.src;
        box.querySelector("img").alt = img.alt;
        box.querySelector("figcaption").textContent = f.querySelector("figcaption").textContent;
        const close = () => { box.remove(); removeEventListener("keydown", esc); };
        const esc = (e) => { if (e.key === "Escape") close(); };
        box.addEventListener("click", close);
        addEventListener("keydown", esc);
        document.body.appendChild(box);
      });
    });
  }
})();
