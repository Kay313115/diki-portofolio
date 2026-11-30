// ================= TEKS MENGETIK HERO =================
const texts = [
  "Diki Dwi Nugroho",
  "Frontend Developer",
  "Lulusan SMK Otomotif"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingEl = document.getElementById("typing");

function type() {
  if (!typingEl) return;

  const currentText = texts[textIndex];
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = currentText.slice(0, charIndex);

  let speed = isDeleting ? 40 : 90;

  if (!isDeleting && charIndex === currentText.length) {
    speed = 1400;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

if (typingEl) {
  typingEl.textContent = "";
  type();
}

// ================= FORM KIRIM KE WHATSAPP =================
const form = document.getElementById("form");
const formStatus = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const nama = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const judul = (data.get("subject") || "").toString().trim();
    const pesan = (data.get("message") || "").toString().trim();

    if (!nama || !email || !judul || !pesan) {
      if (formStatus) {
        formStatus.textContent = "Harap lengkapi semua kolom sebelum mengirim.";
        formStatus.classList.add("error");
      }
      return;
    }

    const noWa = "6281585059946";
    const text = `Halo mas, ada pesan dari web:

Nama: ${nama}
Email: ${email}
Judul: ${judul}
Pesan: ${pesan}`;

    const url = `https://wa.me/${noWa}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    if (formStatus) {
      formStatus.textContent = "Mengarahkan ke WhatsApp...";
      formStatus.classList.remove("error");
    }
    form.reset();
  });
}

// ================= NAV + HAMBURGER + SCROLL SPY =================
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const navLinks = document.querySelectorAll(".menu a");
const sections = document.querySelectorAll("section[id]");

function setMenuOpen(open) {
  if (!menu || !hamburger) return;
  menu.classList.toggle("active", open);
  hamburger.textContent = open ? "✕" : "☰";
  hamburger.setAttribute("aria-expanded", String(open));
}

if (hamburger && menu) {
  hamburger.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("active"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) {
      setMenuOpen(false);
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((n) => n.classList.remove("active"));
    link.classList.add("active");
    setMenuOpen(false);
  });
});

window.addEventListener("scroll", () => {
  let current = "";
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

  if (atBottom && sections.length > 0) {
    current = sections[sections.length - 1].id;
  } else {
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

// ================= TAHUN FOOTER OTOMATIS =================
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
// ================= NAVBAR BLUR SAAT SCROLL =================
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }
});

// ================= SCROLL REVEAL =================
const revealTargets = document.querySelectorAll(
  ".about > *, .services .card, .skill-wrap > div, .project .p-card, .contact > *"
);

revealTargets.forEach((el, idx) => {
  el.classList.add("reveal");
  if (el.classList.contains("card") || el.classList.contains("p-card")) {
    el.dataset.delay = String((idx % 2) * 120);
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.delay || 0);

        setTimeout(() => {
          el.classList.add("visible");
        }, delay);

        observer.unobserve(el);
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}

// ================= ANIMASI SKILL BAR & LINGKARAN =================
const skillsSection = document.getElementById("skills");
const skillFills = document.querySelectorAll(".fill");
const skillCircles = document.querySelectorAll(".circle");

// Simpan target lebar lalu reset ke 0% sebelum terlihat
skillFills.forEach((fill) => {
  fill.dataset.target = fill.style.width || "0%";
  fill.style.width = "0%";
});

// Simpan target angka lingkaran lalu reset ke 0
skillCircles.forEach((circle) => {
  const target = parseInt(circle.style.getPropertyValue("--p"), 10) || 0;
  circle.dataset.target = String(target);
  circle.style.setProperty("--p", "0");
  const span = circle.querySelector("span");
  if (span) span.textContent = "0%";
});

function animateSkills() {
  skillFills.forEach((fill, index) => {
    setTimeout(() => {
      fill.style.width = fill.dataset.target;
    }, index * 100);
  });

  skillCircles.forEach((circle) => {
    const target = Number(circle.dataset.target || 0);
    const span = circle.querySelector("span");
    const duration = 1000;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      circle.style.setProperty("--p", current.toFixed(1));
      if (span) span.textContent = `${Math.round(current)}%`;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  });
}

if (skillsSection && "IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      if (entries[0].isIntersecting) {
        animateSkills();
        observer.unobserve(skillsSection);
      }
    },
    { threshold: 0.2 }
  );
  skillObserver.observe(skillsSection);
} else {
  animateSkills();
}
// ================= SCROLL PROGRESS & BACK TO TOP =================
const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && scrollable > 0) {
    const percent = Math.min((window.scrollY / scrollable) * 100, 100);
    scrollProgress.style.width = `${percent}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 400);
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ================= CURSOR SPOTLIGHT =================
const cursorGlow = document.getElementById("cursor-glow");

if (cursorGlow) {
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    cursorGlow.style.setProperty("--x", `${e.clientX}px`);
    cursorGlow.style.setProperty("--y", `${e.clientY}px`);
  });
}

// ================= SALIN EMAIL 1-KLIK =================
const copyEmailBtn = document.getElementById("copy-email");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "";
    const label = copyEmailBtn.querySelector("span");
    if (!email || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.classList.add("copied");
      if (label) label.textContent = "Tersalin ✓";

      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        if (label) label.textContent = "Salin";
      }, 2000);
    } catch {
      if (label) label.textContent = "Gagal salin";
    }
  });
}
