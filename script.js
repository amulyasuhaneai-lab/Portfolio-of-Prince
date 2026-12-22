/* =====================================================================
   EDIT THIS SECTION ONLY  –  your videos, social links and contact form
   ===================================================================== */
const CONFIG = {
  // Your social profile links (replace the "#" ones)
  social: {
    instagram: "https://www.instagram.com/unseen_25th",
    youtube:   "https://www.youtube.com/@prncfiles",
    linkedin:  "https://www.linkedin.com/in/YOUR_PROFILE"
  },

  // Showreel video (button on the home page)
  // Use ONE of:  "videos/showreel.mp4"  |  "https://youtu.be/VIDEO_ID"  |  Google Drive share link
  showreel: "videos/showreel.mp4",

  // Contact form: messages are delivered to your Gmail through FormSubmit (free).
  // FIRST TIME ONLY: after the website is online, send one test message, then open the
  // 'Activate FormSubmit' email in designerprince31@gmail.com and click Confirm.
  formEndpoint: "https://formsubmit.co/ajax/designerprince31@gmail.com",
  email: "designerprince31@gmail.com"
};

// Your portfolio items. type: "reel" (vertical 9:16) or "video" (wide 16:9)
// video: file inside the /videos folder, a YouTube link, or a Google Drive share link
const WORKS = [
  { title: "CDSCOUT Collage Reel",  type: "reel",  thumb: "assets/work-1.jpg", video: "videos/work-1.mp4" },
  { title: "Portrait Photo Transitions", type: "reel", thumb: "assets/work-2.jpg", video: "videos/work-2.mp4" },
  { title: "Devil – Poster Reel",   type: "reel",  thumb: "assets/work-3.jpg", video: "videos/work-3.mp4" },
  { title: "Car Photo Edit",        type: "reel",  thumb: "assets/work-5.jpg", video: "videos/work-5.mp4" },
  { title: "Irfan Bhai Ji Edit",    type: "reel",  thumb: "assets/work-6.jpg", video: "videos/work-6.mp4" },
  { title: "Sara Colour Correction", type: "reel", thumb: "assets/work-7.jpg", video: "videos/work-7.mp4" },
  { title: "Cricket Cup Edit",      type: "video", thumb: "assets/work-4.jpg", video: "videos/work-4.mp4" },
  { title: "Shaadi Highlight Film", type: "video", thumb: "assets/work-8.jpg", video: "videos/work-8.mp4" }
];
/* ===================================================================== */

/* lighter animations on phones so the site stays smooth */
const LITE = matchMedia("(max-width: 900px), (pointer: coarse)").matches;
if (LITE) document.documentElement.classList.add("lite");

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- social links ---------- */
$$("[data-social]").forEach(a => { const u = CONFIG.social[a.dataset.social]; if (u) a.href = u; });

/* ---------- work grid ---------- */
const grid = $("#grid");
WORKS.forEach((w, i) => {
  const b = document.createElement("button");
  b.className = "item " + (w.type === "video" ? "land" : "");
  b.dataset.type = w.type;
  b.setAttribute("aria-label", "Play " + w.title);
  b.innerHTML = `<img src="${w.thumb}" alt="${w.title}" loading="lazy">
                 <span class="pl"><span>▶</span></span><span class="cap">${w.title}</span>`;
  b.addEventListener("click", () => openVideo(w.video, w.type === "reel", w.title));
  grid.appendChild(b);
});
$$("#filters button").forEach(btn => btn.addEventListener("click", () => {
  $$("#filters button").forEach(x => x.classList.toggle("on", x === btn));
  const f = btn.dataset.f;
  $$(".item", grid).forEach(it => it.classList.toggle("hide", f !== "all" && it.dataset.type !== f));
}));

/* ---------- video lightbox ---------- */
const lb = $("#lightbox"), inner = $("#lbInner");
let lastFocus = null;

function toEmbed(url) {
  let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`;
  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  m = url.match(/vimeo\.com\/(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  return null;
}

function openVideo(src, tall, title) {
  lastFocus = document.activeElement;
  inner.innerHTML = "";
  const embed = /^https?:/.test(src) ? toEmbed(src) : null;

  if (embed) {
    const f = document.createElement("iframe");
    f.src = embed; f.title = title || "Video";
    f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true;
    if (tall) f.className = "tall";
    inner.appendChild(f);
  } else {
    const v = document.createElement("video");
    v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "metadata";
    v.src = src;
    v.addEventListener("error", () => {
      inner.innerHTML = `<div class="lb-empty"><h3>Video not found</h3>
        <p>Put your video file at <code>${src}</code> (or paste a YouTube / Drive link in <code>script.js</code>).</p></div>`;
    });
    inner.appendChild(v);
  }
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
}
function closeVideo() {
  lb.hidden = true;
  inner.innerHTML = "";               // stops playback
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
$("#lbClose").addEventListener("click", closeVideo);
lb.addEventListener("click", e => { if (e.target === lb) closeVideo(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeVideo(); });
$("#showreelBtn").addEventListener("click", () => openVideo(CONFIG.showreel, false, "Showreel"));

/* ---------- nav ---------- */
const nav = $("#nav"), links = $("#links"), burger = $("#burger");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 60), { passive: true });
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("a", links).forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); burger.setAttribute("aria-expanded", false);
}));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("a", links).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => spy.observe(s));

/* ---------- contact form ---------- */
const form = $("#form"), status = $("#status");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let ok = true;
  $$("input,textarea", form).forEach(el => {
    const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("bad", bad); if (bad) ok = false;
  });
  status.className = "status";
  if (!ok) { status.textContent = "Please fill every field with valid details."; status.classList.add("err"); return; }

  if (CONFIG.formEndpoint) {
    status.textContent = "Sending…";
    try {
      const fd = new FormData(form);
      fd.append("_subject", "Portfolio message: " + d.subject);
      fd.append("_template", "table"); fd.append("_captcha", "false"); fd.append("_replyto", d.email);
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === "false") throw 0;
      form.reset(); status.textContent = ""; toast("✔ Message sent!", "Thank you, I’ll reply to you soon.");
    } catch {
      status.textContent = "Could not send online – opening your email app instead…"; status.classList.add("err");
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n— " + d.name + " (" + d.email + ")")}`;
    }
  } else {
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app…"; status.classList.add("ok");
  }
});

/* ---------- floating neon sparks ---------- */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#sparks"), x = c.getContext("2d");
  let W, H, P = [];
  const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  size(); addEventListener("resize", size);
  const mk = () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4,
    v: Math.random() * .3 + .1, a: Math.random() * .6 + .2, h: Math.random() < .5 ? 310 : 265 });
  P = Array.from({ length: LITE ? 22 : 70 }, mk);
  (function loop() {
    x.clearRect(0, 0, W, H);
    P.forEach(p => {
      p.y -= p.v; p.x += Math.sin(p.y / 40) * .2;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283);
      x.fillStyle = `hsla(${p.h},100%,70%,${p.a})`; x.shadowColor = `hsl(${p.h},100%,60%)`; x.shadowBlur = LITE ? 0 : 8; x.fill();
    });
    requestAnimationFrame(loop);
  })();
})();


/* ---------- popup toast ---------- */
function toast(title, text) {
  const t = document.createElement("div");
  t.className = "toast"; t.innerHTML = `<b>${title}</b><span>${text}</span>`;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 500); }, 4200);
}

/* ---------- smoke + floating objects in every section ---------- */
$$("main section").forEach((sec, i) => {
  const fx = document.createElement("div"); fx.className = "fx"; fx.setAttribute("aria-hidden", "true");
  const hero = sec.id === "home";
  fx.innerHTML = `
    <img class="cloud c1" src="assets/cloud.webp" alt="">
    <img class="cloud c2" src="assets/cloud.webp" alt="">
    <img class="wisp w1" src="assets/wisp.webp" alt="">
    <img class="wisp w2" src="assets/wisp.webp" alt="">
    <img class="star st1" src="assets/star.webp" alt="" data-depth="30">
    <img class="star st2" src="assets/star.webp" alt="" data-depth="50">
    <img class="star st3" src="assets/spark.webp" alt="" data-depth="20">
    <img class="star st4" src="assets/star.webp" alt="" data-depth="40">`;
  const bg = $(".hero-bg", sec);
  if (bg) bg.after(fx); else sec.prepend(fx);
});

/* ---------- mouse parallax (objects follow the cursor a little) ---------- */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layers = $$("[data-depth], .film, .timeline, .portrait .ring");
  let mx = 0, my = 0, cx = 0, cy = 0;
  addEventListener("mousemove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  (function tick() {
    cx += (mx - cx) * .06; cy += (my - cy) * .06;
    layers.forEach(l => {
      const d = +l.dataset.depth || (l.classList.contains("film") ? 40 : l.classList.contains("timeline") ? -25 : 15);
      l.style.setProperty("--px", (cx * d).toFixed(1) + "px");
      l.style.setProperty("--py", (cy * d).toFixed(1) + "px");
    });
    requestAnimationFrame(tick);
  })();
}

/* ---------- button pop-up effect: pop + ripple + spark burst ---------- */
document.addEventListener("pointerdown", e => {
  const el = e.target.closest(".glow-btn, .filters button, .item, .card, .close, .burger, .links a, .socials a, a.row");
  if (!el) return;
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  if (el.matches(".glow-btn, .filters button")) {
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const rp = document.createElement("span"); rp.className = "ripple";
    rp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(rp); setTimeout(() => rp.remove(), 700);
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let k = 0; k < 14; k++) {
    const p = document.createElement("i"); p.className = "burst";
    const a = (k / 14) * 6.283 + Math.random() * .4, dist = 40 + Math.random() * 50;
    p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a) * dist}px;--dy:${Math.sin(a) * dist}px;background:${k % 2 ? "#ff2fd0" : "#a56bff"}`;
    document.body.appendChild(p); setTimeout(() => p.remove(), 750);
  }
});
