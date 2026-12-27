// ===== Аптека: одностраничная версия (все страницы в одном файле) =====
// Маршруты: #/index, #/catalog?category=…&q=…&price_min=…&price_max=…,
// #/product?id=…, #/cart, #/about, #/contacts

const PRODUCTS = [
  { id: "paracetamol", name: "Парацетамол", category: "medicines", price: 120,
    img: "img/paracetamol.jpg", alt: "Парацетамол, таблетки 500 мг, 20 штук",
    description: "Обезболивающее и жаропонижающее средство. Применяется при головной и зубной боли, боли в мышцах, а также при простуде и гриппе.",
    specs: { "Форма выпуска": "Таблетки", "Дозировка": "500 мг", "Количество": "20 шт." } },
  { id: "ibuprofen", name: "Ибупрофен", category: "medicines", price: 160,
    img: "img/ibuprofen.jpg", alt: "Ибупрофен, таблетки 200 мг, 20 штук",
    description: "Нестероидное противовоспалительное средство. Снимает боль и воспаление, снижает температуру при простудных заболеваниях.",
    specs: { "Форма выпуска": "Таблетки, покрытые оболочкой", "Дозировка": "200 мг", "Количество": "20 шт." } },
  { id: "vitamin-d3", name: "Витамин D3", category: "vitamins", price: 590,
    img: "img/vitamin-d3.jpg", alt: "Витамин D3, упаковка 60 капсул",
    description: "Витамин D3 в капсулах для поддержки иммунитета и здоровья костей. Рекомендуется в осенне-зимний период.",
    specs: { "Форма выпуска": "Капсулы", "Дозировка": "2000 МЕ", "Количество": "60 шт." } },
  { id: "multivitamins-kids", name: "Поливитамины детские", category: "vitamins", price: 340,
    img: "img/multivitamins-kids.jpg", alt: "Поливитамины для детей, жевательные таблетки",
    description: "Жевательные таблетки с витаминами и минералами для детей от 3 лет. Поддерживают иммунитет и развитие ребёнка.",
    specs: { "Форма выпуска": "Жевательные таблетки", "Возраст": "от 3 лет", "Количество": "30 шт." } },
  { id: "vitamin-c", name: "Витамин C", category: "vitamins", price: 450,
    img: "img/vitamin-c.jpg", alt: "Витамин C, шипучие таблетки со вкусом апельсина",
    description: "Шипучие таблетки с витамином C для поддержки иммунитета. Растворяются в воде, имеют приятный апельсиновый вкус.",
    specs: { "Форма выпуска": "Шипучие таблетки", "Дозировка": "1000 мг", "Количество": "20 шт." } },
  { id: "diapers", name: "Подгузники детские", category: "mother", price: 890,
    img: "img/diapers.jpg", alt: "Подгузники детские, упаковка",
    description: "Мягкие гипоаллергенные подгузники с индикатором наполнения и эластичным поясом. Надёжно защищают кожу малыша.",
    specs: { "Размер": "3 (6–10 кг)", "Количество": "60 шт.", "Особенности": "Индикатор наполнения" } },
  { id: "baby-cream", name: "Детский крем", category: "mother", price: 230,
    img: "img/baby-cream.jpg", alt: "Детский крем для чувствительной кожи",
    description: "Питательный крем для чувствительной кожи малыша. Защищает от опрелостей и смягчает кожу после купания.",
    specs: { "Объём": "100 мл", "Возраст": "с рождения", "Тип кожи": "Чувствительная" } },
  { id: "toothpaste", name: "Зубная паста", category: "care", price: 190,
    img: "img/toothpaste.jpg", alt: "Зубная паста мятная, 100 мл",
    description: "Паста для ежедневной гигиены полости рта с фтором. Свежее мятное дыхание и защита от кариеса.",
    specs: { "Объём": "100 мл", "Состав": "С фтором", "Вкус": "Мята" } },
  { id: "sanitizer", name: "Гель антисептический", category: "care", price: 150,
    img: "img/sanitizer.jpg", alt: "Антисептический гель для рук с дозатором",
    description: "Антисептический гель для рук без воды и полотенца. Не сушит кожу благодаря глицерину в составе.",
    specs: { "Объём": "250 мл", "Спирт": "70%", "Дозатор": "Помпа" } },
  { id: "bandage", name: "Бинт стерильный", category: "care", price: 85,
    img: "img/bandage.jpg", alt: "Бинт стерильный медицинский, 5 м × 10 см",
    description: "Стерильный медицинский бинт для перевязки. Входит в обязательный состав домашней аптечки.",
    specs: { "Размер": "5 м × 10 см", "Стерильность": "Да", "Упаковка": "Индивидуальная" } },
  { id: "thermometer", name: "Термометр цифровой", category: "tech", price: 520,
    img: "img/thermometer.jpg", alt: "Цифровой медицинский термометр",
    description: "Электронный термометр с быстрым измерением и звуковым сигналом. Автоматическое отключение для экономии батареи.",
    specs: { "Тип": "Электронный", "Время измерения": "10–60 сек", "Память": "Последнее измерение" } },
  { id: "tonometer", name: "Тонометр автоматический", category: "tech", price: 2450,
    img: "img/tonometer.jpg", alt: "Автоматический тонометр с манжетой",
    description: "Автоматический тонометр на плечо с крупным дисплеем и памятью на последние измерения. Подходит для ежедневного контроля давления.",
    specs: { "Тип": "Автоматический", "Манжета": "Плечевая", "Память": "30 измерений" } }
];

const CATEGORIES = {
  medicines: "Лекарства",
  vitamins: "Витамины",
  mother: "Мама и малыш",
  care: "Уход",
  tech: "Медтехника"
};

// ---------- Корзина (localStorage) ----------
const CART_KEY = "pharmacy-cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, qty) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + (qty || 1);
  saveCart(cart);
  const product = PRODUCTS.find(p => p.id === id);
  showToast(product ? "«" + product.name + "» добавлен в корзину" : "Товар добавлен в корзину");
}

function removeFromCart(id) {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
}

function setQty(id, qty) {
  const cart = getCart();
  qty = Math.max(1, Math.min(99, qty));
  cart[id] = qty;
  saveCart(cart);
}

function cartTotalCount() {
  return Object.values(getCart()).reduce((sum, n) => sum + n, 0);
}

function cartTotalSum() {
  return Object.entries(getCart()).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find(p => p.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);
}

function formatPrice(n) {
  return n.toLocaleString("ru-RU") + " ₽";
}

// ---------- Счётчик корзины ----------
function updateCartCount() {
  const badge = document.querySelector(".cart-count");
  if (!badge) return;
  const count = cartTotalCount();
  badge.textContent = count;
  badge.classList.toggle("is-visible", count > 0);
}

// ---------- Всплывающее сообщение ----------
let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2500);
}

// ---------- Маршрутизация ----------
const ROUTES = ["index", "catalog", "product", "cart", "about", "contacts"];

function parseHash() {
  const h = location.hash.replace(/^#\/?/, "");
  const [path, qs] = h.split("?");
  return {
    page: ROUTES.includes(path) ? path : "index",
    params: new URLSearchParams(qs || "")
  };
}

function renderRoute() {
  const { page, params } = parseHash();
  document.querySelectorAll("[data-route]").forEach(s => {
    s.hidden = s.dataset.route !== page;
  });

  // Подсветка активного пункта меню
  document.querySelectorAll(".nav__list a[data-nav]").forEach(a => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  // Закрыть мобильное меню при переходе
  const navList = document.querySelector(".nav__list");
  if (navList) navList.classList.remove("is-open");

  if (page === "catalog") renderCatalog(params);
  if (page === "product") renderProduct(params);
  if (page === "cart") renderCart();

  window.scrollTo(0, 0);
}

function navigate(hash) {
  if (location.hash === hash) renderRoute();
  else location.hash = hash;
}

// ---------- Мобильное меню (тема 11) ----------
// Открытие/закрытие по кнопке-гамбургеру, закрытие по ссылке и по Escape,
// возврат фокуса на кнопку. Активный пункт подсвечивает renderRoute
// через aria-current="page" (см. данные data-nav в разметке).
function initMenu() {
  const burger = document.querySelector(".burger");
  const navList = document.querySelector(".nav__list");
  if (!burger || !navList) return;

  // Обработчик нажатия на кнопку-гамбургер: переключаем меню
  // и синхронизируем aria-expanded для доступности
  burger.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  // Закрытие меню при нажатии на ссылку (на мобильном)
  navList.addEventListener("click", (event) => {
    if (event.target.closest("a") && navList.classList.contains("is-open")) {
      navList.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  // Закрытие меню по клавише Escape, фокус возвращается на кнопку
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navList.classList.contains("is-open")) {
      navList.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.focus();
    }
  });
}

// ---------- Поиск из шапки ----------
function initSearch() {
  const form = document.querySelector("#header-search");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = form.querySelector("[name=q]").value.trim();
    navigate("#/catalog" + (q ? "?q=" + encodeURIComponent(q) : ""));
  });
}

// ---------- Кнопки «В корзину» (делегирование) ----------
function initAddButtons() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-to-cart]");
    if (!btn) return;
    e.preventDefault();
    const qtyInput = document.querySelector("#product-qty");
    const qty = (btn.closest(".product-detail") && qtyInput) ? parseInt(qtyInput.value, 10) || 1 : 1;
    addToCart(btn.dataset.addToCart, qty);
    if (btn.dataset.redirect) navigate("#/" + btn.dataset.redirect);
  });
}

// ---------- Карточка товара ----------
function renderProduct(params) {
  const container = document.querySelector(".product-detail");
  if (!container) return;

  const id = params.get("id");
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  const specs = Object.entries(product.specs)
    .map(([k, v]) => "<dt>" + k + "</dt><dd>" + v + "</dd>")
    .join("");

  container.innerHTML = `
    <img src="${product.img}" alt="${product.alt}" width="400" height="400">
    <div class="product-detail__info">
      <h1>${product.name}</h1>
      <p class="price">${formatPrice(product.price)}</p>
      <p>${product.description}</p>
      <h2>Характеристики</h2>
      <dl>${specs}</dl>
      <div class="product-detail__actions">
        <label>Количество
          <input type="number" id="product-qty" value="1" min="1" max="99">
        </label>
        <button class="btn btn-accent" data-add-to-cart="${product.id}">В корзину</button>
        <a href="#/cart" class="btn btn-outline" data-add-to-cart="${product.id}" data-redirect="cart">Заказать</a>
      </div>
    </div>
  `;
}

// ---------- Каталог: фильтрация и поиск ----------
function renderCatalog(params) {
  const grid = document.querySelector("#page-catalog .product-grid");
  if (!grid) return;

  const category = params.get("category") || "";
  const query = (params.get("q") || "").trim();
  const queryLower = query.toLowerCase();
  const min = parseInt(params.get("price_min"), 10) || 0;
  const maxRaw = params.get("price_max");
  const max = maxRaw === null || maxRaw === "" ? Infinity : parseInt(maxRaw, 10) || 0;

  // Значения фильтров в форме
  const form = document.querySelector("#price-filter");
  if (form) {
    form.querySelector("[name=price_min]").value = params.get("price_min") || "";
    form.querySelector("[name=price_max]").value = maxRaw || "";
  }

  // Подсветка активной категории
  document.querySelectorAll(".filters a[data-category]").forEach(a => {
    a.classList.toggle("is-active", a.dataset.category === category);
  });

  // Поисковый запрос в поле поиска шапки
  const searchInput = document.querySelector("#header-search [name=q]");
  if (searchInput && query) searchInput.value = query;

  // Фильтрация
  const items = PRODUCTS.filter(p => {
    if (category && p.category !== category) return false;
    if (queryLower && !p.name.toLowerCase().includes(queryLower)) return false;
    if (p.price < min) return false;
    if (p.price > max) return false;
    return true;
  });

  // Заголовок и счётчик
  const h1 = document.querySelector("#page-catalog .catalog h1");
  if (h1) {
    let title = "Каталог товаров";
    if (category && CATEGORIES[category]) title = CATEGORIES[category];
    if (query) title = "Поиск: «" + query + "»";
    h1.textContent = title;
  }
  const meta = document.querySelector("#page-catalog .catalog__meta");
  if (meta) meta.textContent = "Найдено товаров: " + items.length;

  // Убрать прошлую надпись «не найдено»
  const oldEmpty = grid.parentElement.querySelector(".catalog__empty");
  if (oldEmpty) oldEmpty.remove();

  if (!items.length) {
    grid.innerHTML = "";
    const empty = document.createElement("p");
    empty.className = "catalog__empty";
    empty.textContent = "Товары не найдены. Попробуйте изменить параметры поиска или сбросить фильтры.";
    grid.after(empty);
    return;
  }

  grid.innerHTML = items.map(p => `
    <article class="product-card">
      <a href="#/product?id=${p.id}"><img src="${p.img}" alt="${p.alt}" width="400" height="400" loading="lazy"></a>
      <h3><a href="#/product?id=${p.id}">${p.name}</a></h3>
      <p class="price">${formatPrice(p.price)}</p>
      <button class="btn btn-accent" data-add-to-cart="${p.id}">В корзину</button>
    </article>
  `).join("");
}

// ---------- Фильтр по цене ----------
function initPriceFilter() {
  const form = document.querySelector("#price-filter");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { params } = parseHash();
    const out = new URLSearchParams();
    const cat = params.get("category");
    const q = params.get("q");
    if (cat) out.set("category", cat);
    if (q) out.set("q", q);
    const pmin = form.querySelector("[name=price_min]").value.trim();
    const pmax = form.querySelector("[name=price_max]").value.trim();
    if (pmin !== "") out.set("price_min", pmin);
    if (pmax !== "") out.set("price_max", pmax);
    const qs = out.toString();
    navigate("#/catalog" + (qs ? "?" + qs : ""));
  });
}

// ---------- Корзина ----------
function renderCart() {
  const tbody = document.querySelector("#page-cart .cart-table tbody");
  if (!tbody) return;

  const cart = getCart();
  const ids = Object.keys(cart);
  const table = document.querySelector("#page-cart .cart-table");
  const totalEl = document.querySelector("#page-cart .cart-total");
  const emptyEl = document.querySelector("#page-cart .cart-empty");
  const orderForm = document.querySelector("#page-cart .order-form");

  if (!ids.length) {
    if (table) table.style.display = "none";
    if (totalEl) totalEl.style.display = "none";
    if (orderForm) orderForm.style.display = "none";
    if (emptyEl) {
      emptyEl.style.display = "block";
      emptyEl.innerHTML = "Корзина пуста. Перейдите в каталог, чтобы выбрать товары." +
        '<br><button class="btn btn-accent" disabled>Оформить заказ</button>';
    }
    return;
  }

  if (table) table.style.display = "";
  if (totalEl) totalEl.style.display = "";
  if (orderForm) orderForm.style.display = "";
  if (emptyEl) emptyEl.style.display = "none";

  tbody.innerHTML = ids.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return "";
    const qty = cart[id];
    return `
      <tr data-id="${id}">
        <td><img class="cart-table__img" src="${p.img}" alt="${p.alt}" width="64" height="64"> ${p.name}</td>
        <td>${formatPrice(p.price)}</td>
        <td>
          <span class="qty">
            <button type="button" class="qty-dec" aria-label="Уменьшить количество">−</button>
            <input type="number" class="qty-input" value="${qty}" min="1" max="99" aria-label="Количество">
            <button type="button" class="qty-inc" aria-label="Увеличить количество">+</button>
          </span>
        </td>
        <td class="row-sum">${formatPrice(p.price * qty)}</td>
        <td><button type="button" class="btn btn-outline-danger row-remove">Удалить</button></td>
      </tr>
    `;
  }).join("");

  updateCartTotal();

  tbody.addEventListener("click", cartTableClick);
  tbody.addEventListener("change", cartTableChange);
}

function cartTableClick(e) {
  const row = e.target.closest("tr[data-id]");
  if (!row) return;
  const id = row.dataset.id;
  const input = row.querySelector(".qty-input");

  if (e.target.classList.contains("qty-dec") || e.target.classList.contains("qty-inc")) {
    let qty = parseInt(input.value, 10) || 1;
    qty += e.target.classList.contains("qty-inc") ? 1 : -1;
    qty = Math.max(1, Math.min(99, qty));
    input.value = qty;
    setQty(id, qty);
    refreshCartRow(row);
  }
  if (e.target.classList.contains("row-remove")) {
    removeFromCart(id);
    renderCart();
    showToast("Товар удалён из корзины");
  }
}

function cartTableChange(e) {
  if (!e.target.classList.contains("qty-input")) return;
  const row = e.target.closest("tr[data-id]");
  const qty = Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1));
  setQty(row.dataset.id, qty);
  e.target.value = qty;
  refreshCartRow(row);
}

function refreshCartRow(row) {
  const product = PRODUCTS.find(p => p.id === row.dataset.id);
  const qty = parseInt(row.querySelector(".qty-input").value, 10) || 1;
  row.querySelector(".row-sum").textContent = formatPrice(product.price * qty);
  updateCartTotal();
}

function updateCartTotal() {
  const totalEl = document.querySelector("#page-cart .cart-total");
  if (totalEl) totalEl.innerHTML = "Итого: <strong>" + formatPrice(cartTotalSum()) + "</strong>";
}

// ---------- Валидация форм ----------
function initForms() {
  document.querySelectorAll("form[data-validate]").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll("[required]").forEach(field => {
        const error = field.closest("label").querySelector(".field-error");
        let ok = field.value.trim() !== "";
        if (ok && field.type === "tel") {
          ok = /^\+?[\d\s\-()]{10,}$/.test(field.value.trim());
        }
        if (ok && field.type === "email") {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        }
        field.classList.toggle("is-invalid", !ok);
        if (error) error.classList.toggle("is-visible", !ok);
        if (!ok) valid = false;
      });

      if (!valid) return;

      const success = form.parentElement.querySelector(".form-success");
      if (success) {
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      showToast("Заявка отправлена (учебный прототип)");
      form.reset();
    });
  });
}

// ---------- День 9: отключение GIF-инструкции при prefers-reduced-motion ----------
// GIF нельзя остановить через CSS, поэтому он подменяется статичной картинкой
// со всеми четырьмя шагами (текст шагов продублирован списком в разметке).
function applyReducedMotion() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("img[data-gif]").forEach(img => {
      if (img.getAttribute("src") !== "img/gif/how-to-use-static.png") {
        img.src = "img/gif/how-to-use-static.png";
      }
    });
  }
}

// ---------- Инициализация ----------
document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initSearch();
  initAddButtons();
  initPriceFilter();
  initForms();
  updateCartCount();
  applyReducedMotion();
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
});
