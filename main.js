// Gallery photos — to add one, drop horse-NN.jpg + horse-NN-sm.jpg into /images and add a line here.
const PHOTOS = [
  [13, "A dark bay horse rolling joyfully on its back in the grass"],
  [12, "A white horse standing among apple blossom in the orchard"],
  [3,  "Three curious horses looking over a yard gate"],
  [14, "A bay horse lying down in the field, looking relaxed"],
  [19, "The herd spread out grazing across a wide green field"],
  [17, "A dapple-grey horse looking out over a stable door"],
  [10, "A small herd grazing under a wide blue sky"],
  [16, "Two bay horses grazing side by side"],
  [2,  "Horses relaxing in the stone-built stable yard"],
  [11, "A skewbald pony with a long mane grazing beneath an apple tree"],
  [8,  "A bay horse enjoying a good scratch in the field"],
  [18, "Two chestnut horses looking over the yard gate for a fuss"],
  [15, "Four horses grazing on the hilltop with Devon views behind"],
  [1,  "Rugged horses lying down to rest on a sunny bank"],
  [9,  "Open pasture with fair-weather clouds"],
  [7,  "Lush long grass along a hedgerow in early summer"],
  [5,  "Horses in rugs crossing a green winter field"],
  [6,  "Haylage being made — grass rows drying in the field"],
  [4,  "A sweeping view across the grazing towards the woods"],
];
const pad = n => String(n).padStart(2, "0");

const grid = document.getElementById("grid");
if (grid) PHOTOS.forEach(([n, alt], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", "View larger: " + alt);
  b.innerHTML = `<img src="images/horse-${pad(n)}-sm.jpg" alt="${alt}" loading="lazy">`;
  b.addEventListener("click", () => openLb(i));
  grid.appendChild(b);
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let cur = 0, lastFocus = null;
function show(i) {
  cur = (i + PHOTOS.length) % PHOTOS.length;
  const [n, alt] = PHOTOS[cur];
  lbImg.src = `images/horse-${pad(n)}.jpg`;
  lbImg.alt = alt;
}
function openLb(i) { lastFocus = document.activeElement; show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); }
function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
lb.querySelector(".lb-close").onclick = closeLb;
lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
lb.querySelector(".lb-next").onclick = () => show(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
let tx = 0;
lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });

// Header: solid background after scrolling past hero top
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 40 || !document.querySelector(".hero"));
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  header.classList.add("solid");
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Footer year
const yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();
