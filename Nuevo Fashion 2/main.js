/* =========================
   FASHION SHOP MELADY
   JS: menú + catálogo + modal + mini galería + chips + favoritos
========================= */

// Año automático
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Menú hamburguesa
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => menu.classList.toggle("show"));
}

// =========================
// CATÁLOGO
// =========================
const productsEl = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const countBadge = document.getElementById("countBadge");

// Chips
const catChips = document.getElementById("catChips");
let activeCat = "all";

// Modal
const detailModal = document.getElementById("detailModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalThumbs = document.getElementById("modalThumbs");

const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalSizes = document.getElementById("modalSizes");
const modalCategory = document.getElementById("modalCategory");
const modalCode = document.getElementById("modalCode");
const modalWhats = document.getElementById("modalWhats");
const modalShare = document.getElementById("modalShare");
const relatedGrid = document.getElementById("relatedGrid");

// WhatsApp (Honduras)
const WHATS_NUMBER = "50488395344";

/* ===== Favoritos (localStorage) ===== */
const FAV_KEY = "fsm_favs";
function loadFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); }
  catch { return []; }
}
function saveFavs(arr) {
  localStorage.setItem(FAV_KEY, JSON.stringify(arr));
}
function isFav(id) {
  return loadFavs().includes(id);
}
function toggleFav(id) {
  const favs = loadFavs();
  const idx = favs.indexOf(id);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(id);
  saveFavs(favs);
  return favs.includes(id);
}

/* ===== Productos (SIN PRECIOS) ===== */
const PRODUCTS = [
  { id:"conjunto-rojo", name:"Conjunto rojo", category:"conjuntos", code:"SP0135", img:"conjunto-rojo.jpg",
    desc:"Conjunto elegante con botones dorados. Ideal para salir o evento.", sizes:"S, M, L, XL" },

  { id:"conjunto-negro", name:"Conjunto negro bordado", category:"conjuntos", code:"ACHW0581", img:"conjunto-negro.jpg",
    desc:"Negro chic con detalle bordado. Se ve fino y combina con todo.", sizes:"S, M, L, XL" },

  { id:"conjunto-rosa", name:"Conjunto rosa", category:"conjuntos", code:"SET-ROSA", img:"conjunto-rosa.jpg",
    desc:"Conjunto en tono rosa, elegante y súper combinable.", sizes:"S, M, L, XL" },

  { id:"tacon-rojo", name:"Tacón rojo glam", category:"calzado", code:"TK-ROJO", img:"tacon-rojo.jpg",
    desc:"Tacón con brillo y transparencia. Glam total para destacar.", sizes:"36–40 (según disponibilidad)" },

  { id:"tacones", name:"Tacones moño (varios colores)", category:"calzado", code:"TK-MONO", img:"tacones.jpg",
    desc:"Colección de tacones con moño: elegantes y súper femeninos.", sizes:"36–40 (según disponibilidad)" },

  { id:"sandalia", name:"Sandalia flor", category:"calzado", code:"SAN-FLOR", img:"sandalia.jpg",
    desc:"Sandalia con flor statement. Perfecta para look fresco y chic.", sizes:"36–40 (según disponibilidad)" },

  { id:"alexander-negro", name:"Tenis Alexander negro", category:"calzado", code:"MM-Y021", img:"alexander-negro.jpg",
    desc:"Tenis negro minimal. Fácil de combinar y full estilo.", sizes:"40–44" },

  { id:"alexander-blanco", name:"Tenis Alexander blanco/rosa", category:"calzado", code:"MM-Y024", img:"alexander-blanco.jpg",
    desc:"Tenis blanco con detalle rosa. Clean, femenino y moderno.", sizes:"36–40" },

  { id:"jeans-1", name:"Baggy Jean liso", category:"jeans", code:"BJ-LISO", img:"jeans-hombre1.jpg",
    desc:"Baggy jean con caída cool. Ideal para outfit urbano.", sizes:"30, 32, 34, 36" },

  { id:"jeans-2", name:"Baggy Jean carpintero", category:"jeans", code:"BJ-CARP", img:"jeans-hombre2.jpg",
    desc:"Baggy con estilo carpintero, color azul claro.", sizes:"30, 32, 34, 36" },

  { id:"blusa", name:"Blusa verde romántica", category:"blusas", code:"BLU-VERDE", img:"blusa.jpg",
    desc:"Blusa verde suave con mangas delicadas. Se ve fina y femenina.", sizes:"S, M, L (según disponibilidad)" },

  { id:"chongos", name:"Moños (chongos) satin", category:"accesorios", code:"ACC-MONO", img:"chongos.jpg",
    desc:"Moños satin en tonos cute. Toque femenino al instante.", sizes:"Unitalla" },

  { id:"ganchos-flor", name:"Ganchos flor (colores)", category:"accesorios", code:"ACC-FLOR", img:"ganchos-flor.jpg",
    desc:"Ganchos flor súper lindos. Perfectos para el cabello.", sizes:"Unitalla" },

  { id:"gloss", name:"Gloss Plump Effect", category:"beauty", code:"BEA-GLOSS", img:"gloss.jpg",
    desc:"Gloss efecto plump. Brillito lindo para elevar el look.", sizes:"Varios tonos" },

  { id:"paleta", name:"Paleta de sombras", category:"beauty", code:"BEA-PALETA", img:"paleta-maquillaje.jpg",
    desc:"Paleta de sombras con tonos cálidos y brillitos.", sizes:"35 colores" },

  { id:"skincare", name:"Acne Patch (skincare)", category:"beauty", code:"BEA-SKIN", img:"skincare.jpg",
    desc:"Parches para granitos. Skincare práctico y discreto.", sizes:"36 pcs" },

  { id:"mascarilla", name:"Mascarilla Skincare", category:"beauty", code:"BEA-MASK", img:"mascarilla-skincare.jpg",
    desc:"Mascarilla para cuidado de la piel. Glow y frescura.", sizes:"1 unidad" },

  { id:"encrespadoras", name:"Encrespadoras (set)", category:"beauty", code:"BEA-ENC", img:"encrespadoras.jpg",
    desc:"Encrespadoras para pestañas. Fácil y práctico.", sizes:"Set" },

  { id:"cartera-corazon", name:"Cartera corazón", category:"accesorios", code:"ACC-COR", img:"cartera-corazon.jpg",
    desc:"Cartera con detalle corazón. Cute y combinable.", sizes:"Unitalla" },

  { id:"tenis-hombre", name:"Tenis hombre", category:"calzado", code:"TEN-HOM", img:"tenis-hombre.jpg",
    desc:"Tenis cómodos para diario. Estilo y comodidad.", sizes:"Según disponibilidad" },

  { id:"blusa-2", name:"Blusa (nueva)", category:"blusas", code:"BLU-02", img:"blusa1.jpg",
    desc:"Blusa nueva, linda y combinable para cualquier ocasión.", sizes:"S, M, L (según disponibilidad)" },
];

function categoryLabel(cat) {
  const map = { conjuntos:"Conjuntos", calzado:"Calzado", jeans:"Jeans", blusas:"Blusas", accesorios:"Accesorios", beauty:"Beauty" };
  return map[cat] || cat;
}

function waLinkForProduct(p) {
  const msg = `Hola Fashion Shop Melady 💗 Quiero consultar por: ${p.name} (${p.code}).`;
  return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// Render productos
function renderProducts(list) {
  if (!productsEl) return;

  productsEl.innerHTML = list.map(p => {
    const fav = isFav(p.id);
    return `
      <article class="product product-photo" data-id="${p.id}" data-category="${p.category}">
        <div class="product-media">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="product-chip">${categoryLabel(p.category)}</span>

          <button class="fav-btn ${fav ? "active" : ""}" type="button" data-fav="${p.id}" aria-label="Favorito">
            <span>${fav ? "♥" : "♡"}</span>
          </button>
        </div>

        <div class="body">
          <h4>${p.name} <span class="badge">${p.code}</span></h4>
          <p>${p.desc}</p>

          <div class="product-actions">
            <button class="btn btn-outline small" data-detail="${p.id}">Ver detalle</button>
            <a class="btn small" href="${waLinkForProduct(p)}" target="_blank" rel="noopener">Consultar</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  if (countBadge) countBadge.textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;
}

// Filtros
function applyFilters() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  const cat = activeCat || "all";

  const filtered = PRODUCTS.filter(p => {
    const matchesCat = (cat === "all") ? true : p.category === cat;
    const hay = `${p.name} ${p.code} ${p.category} ${p.desc}`.toLowerCase();
    const matchesQ = q ? hay.includes(q) : true;
    return matchesCat && matchesQ;
  });

  renderProducts(filtered);
}

/* ===== Mini galería ===== */
function getImages(p) {
  const arr = (Array.isArray(p.imgs) && p.imgs.length) ? p.imgs : [p.img];
  return [...new Set(arr)];
}

function setMainImage(src, clickedBtn) {
  if (!modalImg) return;
  modalImg.src = src;

  if (modalThumbs) modalThumbs.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
  if (clickedBtn) clickedBtn.classList.add("active");
}

function renderThumbs(images) {
  if (!modalThumbs) return;

  if (images.length <= 1) {
    modalThumbs.innerHTML = "";
    return;
  }

  modalThumbs.innerHTML = images.map((src, i) => `
    <button class="thumb ${i === 0 ? "active" : ""}" type="button" data-src="${src}">
      <img src="${src}" alt="Miniatura ${i + 1}" loading="lazy">
    </button>
  `).join("");

  modalThumbs.querySelectorAll(".thumb").forEach(btn => {
    btn.addEventListener("click", () => setMainImage(btn.dataset.src, btn));
  });
}

// Modal
function openModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p || !detailModal) return;

  const images = getImages(p);
  setMainImage(images[0], null);
  renderThumbs(images);

  modalTitle.textContent = p.name;
  modalDesc.textContent = p.desc;
  modalSizes.textContent = p.sizes || "—";
  modalCategory.textContent = categoryLabel(p.category);
  modalCode.textContent = `Código: ${p.code}`;
  modalWhats.href = waLinkForProduct(p);

  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  relatedGrid.innerHTML = related.map(r => `
    <button class="related-item" data-detail="${r.id}" type="button">
      <img src="${r.img}" alt="${r.name}" loading="lazy">
      <div class="related-txt">
        <b>${r.name}</b>
        <span>${r.code}</span>
      </div>
    </button>
  `).join("");

  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!detailModal) return;
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Chips
function setActiveChip(cat) {
  activeCat = cat;
  catChips?.querySelectorAll(".cat-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
}

// Init
function setupCatalog() {
  if (!productsEl) return;

  setActiveChip("all");
  renderProducts(PRODUCTS);

  searchInput?.addEventListener("input", applyFilters);

  catChips?.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-chip");
    if (!btn) return;
    setActiveChip(btn.dataset.cat || "all");
    applyFilters();
  });

  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      const id = favBtn.getAttribute("data-fav");
      const nowFav = toggleFav(id);
      favBtn.classList.toggle("active", nowFav);
      const heart = favBtn.querySelector("span");
      if (heart) heart.textContent = nowFav ? "♥" : "♡";
      return;
    }

    const btnDetail = e.target.closest("[data-detail]");
    if (btnDetail) {
      openModal(btnDetail.getAttribute("data-detail"));
      return;
    }

    const close = e.target.closest("[data-close]");
    if (close) closeModal();
  });

  modalClose?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailModal?.classList.contains("open")) closeModal();
  });

  modalShare?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(modalTitle.textContent || "");
      modalShare.textContent = "Copiado ✅";
      setTimeout(() => (modalShare.textContent = "Copiar nombre"), 1100);
    } catch {
      modalShare.textContent = "No se pudo copiar";
      setTimeout(() => (modalShare.textContent = "Copiar nombre"), 1100);
    }
  });

  if (countBadge) countBadge.textContent = `${PRODUCTS.length} productos`;
}

setupCatalog();
