const products = [
  { id: 1, name: "Bananas", category: "Fruits & Vegetables", icon: "🍌", price: 120, desc: "Ripe bananas, sold per bunch. Great for breakfast and smoothies.", tag: "Popular" },
  { id: 2, name: "Fresh Milk 1L", category: "Dairy & Eggs", icon: "🥛", price: 65, desc: "Fresh whole milk for tea, cereal and cooking.", tag: "" },
  { id: 3, name: "Wholemeal Bread", category: "Bakery", icon: "🍞", price: 75, desc: "Soft sliced loaf, baked fresh every morning.", tag: "Popular" },
  { id: 4, name: "Free-range Eggs (12)", category: "Dairy & Eggs", icon: "🥚", price: 420, desc: "A tray of twelve fresh free-range eggs.", tag: "Deal" },
  { id: 5, name: "Rice 2kg", category: "Pantry", icon: "🍚", price: 320, desc: "Long-grain rice for everyday meals.", tag: "" },
  { id: 6, name: "Cooking Oil 1L", category: "Pantry", icon: "🫒", price: 290, desc: "Light cooking oil for daily frying and baking.", tag: "Deal" },
  { id: 7, name: "Tomatoes 1kg", category: "Fruits & Vegetables", icon: "🍅", price: 150, desc: "Fresh, firm tomatoes sold per kilo.", tag: "" },
  { id: 8, name: "Avocados (3 pack)", category: "Fruits & Vegetables", icon: "🥑", price: 60, desc: "Ripe avocados, perfect for salads and toast.", tag: "" },
  { id: 9, name: "Plain Yoghurt 500ml", category: "Dairy & Eggs", icon: "🥣", price: 130, desc: "Creamy plain yoghurt, no added sugar.", tag: "" },
  { id: 10, name: "Orange Juice 1L", category: "Beverages", icon: "🧃", price: 210, desc: "Freshly squeezed orange juice, chilled and ready.", tag: "Popular" },
  { id: 11, name: "Tea Leaves 250g", category: "Beverages", icon: "☕", price: 180, desc: "A fragrant blend for your daily cup.", tag: "" },
  { id: 12, name: "Chocolate Cookies", category: "Snacks", icon: "🍪", price: 140, desc: "Crunchy cookies for tea time and lunchboxes.", tag: "Deal" }
];

const categories = [
  { name: "Fruits & Vegetables", icon: "🥬", desc: "Fresh produce picked for the week" },
  { name: "Dairy & Eggs", icon: "🥛", desc: "Milk, yoghurt, cheese and eggs" },
  { name: "Bakery", icon: "🍞", desc: "Breads and baked goods, fresh daily" },
  { name: "Beverages", icon: "🧃", desc: "Juices, tea, coffee and soft drinks" },
  { name: "Pantry", icon: "🥫", desc: "Rice, oil and everyday cooking staples" },
  { name: "Snacks", icon: "🍪", desc: "Biscuits, crisps and quick bites" }
];

const money = (n) => "KSh " + Number(n).toLocaleString("en-KE");

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

const write = (key, val) => {
  localStorage.setItem(key, JSON.stringify(val));
};

let cart = read("freshhub-cart");

function updateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  });
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem("freshhub-user") || "null");
  } catch {
    return null;
  }
}

function loginUrl(nextPage) {
  const isSubfolder = location.pathname.includes("/pages/");
  const base = isSubfolder ? "login.html" : "pages/login.html";
  const next = nextPage || location.pathname.split("/").pop() || "index.html";
  return base + "?next=" + encodeURIComponent(next);
}

function requireLogin() {
  const page = document.body.dataset.page;
  const protectedPages = ["shop", "products", "categories", "deals", "cart", "orders"];

  if (protectedPages.includes(page) && !currentUser()) {
    location.replace(loginUrl());
    return false;
  }

  return true;
}

function logout() {
  localStorage.removeItem("freshhub-user");
  const isSubfolder = location.pathname.includes("/pages/");
  location.href = isSubfolder ? "../index.html" : "index.html";
}

function header() {
  const el = document.getElementById("site-header");
  if (!el) return;

  const page = document.body.dataset.page;
  const user = currentUser();
  const isSubfolder = location.pathname.includes("/pages/");
  const p = (path) => (isSubfolder ? path : "pages/" + path);
  const homePath = isSubfolder ? "../index.html" : "index.html";

  const publicLinks = [
    ["Home", homePath, "home"],
    ["About", p("about.html"), "about"],
    ["Services", p("services.html"), "services"]
  ];

  const shopLinks = [
    ["Store", p("shop.html"), "shop"],
    ["Products", p("products.html"), "products"],
    ["Categories", p("categories.html"), "categories"],
    ["Deals", p("deals.html"), "deals"],
    ["Orders", p("orders.html"), "orders"]
  ];

  const links = user ? shopLinks : publicLinks;
  const navHtml = links
    .map(([label, href, key]) => `<a class="${page === key ? "active" : ""}" href="${href}">${label}</a>`)
    .join("");

  const actionsHtml = user
    ? `<button class="btn btn-ghost" id="logout-button">Sign out</button><a class="cart-link" href="${p("cart.html")}">🛒 <span class="cart-badge">0</span></a>`
    : `<a href="${p("login.html")}">Sign in</a><a class="btn btn-primary signup" href="${p("signup.html")}">Join free</a>`;

  el.innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${user ? p("shop.html") : homePath}">
          <span class="brand-mark">F</span>Fresh<span>Hub</span>
        </a>
        <button class="menu-toggle" aria-label="Toggle menu">☰</button>
        <nav class="main-nav">${navHtml}</nav>
        <div class="header-actions">${actionsHtml}</div>
      </div>
    </header>
  `;

  el.querySelector(".menu-toggle").addEventListener("click", () => {
    el.querySelector(".main-nav").classList.toggle("open");
  });

  const out = document.getElementById("logout-button");
  if (out) out.addEventListener("click", logout);

  updateCartBadge();
}

function footer() {
  const el = document.getElementById("site-footer");
  if (!el) return;

  const isSubfolder = location.pathname.includes("/pages/");
  const p = (path) => (isSubfolder ? path : "pages/" + path);
  const homePath = isSubfolder ? "../index.html" : "index.html";

  el.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <a class="brand" href="${homePath}">
            <span class="brand-mark">F</span>Fresh<span>Hub</span>
          </a>
          <p>Fresh produce, dairy, bakery and everyday pantry staples — a simpler grocery run. This is a front-end demo store.</p>
        </div>
        <div class="footer-links">
          <a href="${p("products.html")}">Products</a>
          <a href="${p("categories.html")}">Categories</a>
          <a href="${p("services.html")}">Services</a>
          <a href="${p("about.html")}">About</a>
          <a href="${p("join.html")}">Join us</a>
          <a href="${p("cart.html")}">Cart</a>
        </div>
      </div>
      <div class="copyright">© ${new Date().getFullYear()} FreshHub. Demo grocery storefront — no real payments are processed.</div>
    </footer>
  `;
}

function categoryCards(target) {
  const el = document.getElementById(target);
  if (!el) return;

  const isSubfolder = location.pathname.includes("/pages/");
  const prodPath = isSubfolder ? "products.html" : "pages/products.html";

  el.innerHTML = categories
    .map((c) => `
      <a class="category-card" href="${prodPath}?category=${encodeURIComponent(c.name)}">
        <div class="category-icon">${c.icon}</div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
      </a>
    `)
    .join("");
}

function productCard(p) {
  const user = currentUser();
  const action = user
    ? `<button class="add-btn" data-add="${p.id}">Add +</button>`
    : `<a class="add-btn" href="${loginUrl()}">Sign in</a>`;

  return `
    <article class="product-card">
      <div class="product-visual">
        <span>${p.icon}</span>${p.tag ? `<small class="product-tag">${p.tag}</small>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-bottom">
          <span class="price">${money(p.price)}</span>
          ${action}
        </div>
      </div>
    </article>
  `;
}

function renderProducts(list, target) {
  const el = document.getElementById(target);
  if (!el) return;

  el.innerHTML = list.length
    ? list.map(productCard).join("")
    : `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔎</div>
        <h2>No groceries found</h2>
        <p>Try a different search or category.</p>
      </div>
    `;

  el.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)));
  });
}

function addToCart(id) {
  if (!currentUser()) {
    location.href = loginUrl();
    return;
  }

  const product = products.find((x) => x.id === id);
  if (!product) return;

  const existing = cart.find((x) => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  write("freshhub-cart", cart);
  updateCartBadge();

  const btn = document.querySelector(`[data-add="${id}"]`);
  if (btn) {
    btn.textContent = "Added ✓";
    setTimeout(() => {
      if (btn.isConnected) btn.textContent = "Add +";
    }, 900);
  }
}

function home() {
  categoryCards("home-categories");
}

function shop() {
  const user = currentUser();
  const nameEl = document.getElementById("customer-name");
  if (nameEl && user) {
    nameEl.textContent = (user.name || user.email.split("@")[0]).split(" ")[0];
  }

  categoryCards("shop-categories");

  const search = document.getElementById("shop-search");
  const filter = document.getElementById("shop-filter");
  if (!search || !filter) return;

  categories.forEach((c) => {
    filter.insertAdjacentHTML("beforeend", `<option>${c.name}</option>`);
  });

  function apply() {
    let list = [...products];
    if (filter.value) {
      list = list.filter((p) => p.category === filter.value);
    }
    if (search.value) {
      const term = search.value.toLowerCase();
      list = list.filter((p) => (p.name + " " + p.desc + " " + p.category).toLowerCase().includes(term));
    }
    renderProducts(list, "shop-products");
  }

  search.addEventListener("input", apply);
  filter.addEventListener("change", apply);
  apply();
}

function authForms() {
  const login = document.getElementById("login-form");
  if (login) {
    login.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      const accounts = read("freshhub-accounts");
      accounts.push({ email: "demo@freshhub.local", password: "shop1234", name: "Demo Shopper" });

      const account = accounts.find((a) => a.email.toLowerCase() === email && a.password === password);
      const msg = document.getElementById("login-message");

      if (!account) {
        msg.textContent = "We couldn't find that account. Check your details or create an account.";
        msg.hidden = false;
        return;
      }

      localStorage.setItem("freshhub-user", JSON.stringify({ email: account.email, name: account.name }));
      location.href = new URLSearchParams(location.search).get("next") || "shop.html";
    });
  }

  const signup = document.getElementById("signup-form");
  if (signup) {
    signup.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim().toLowerCase();
      const password = document.getElementById("signup-password").value;

      const accounts = read("freshhub-accounts");
      const msg = document.getElementById("signup-message");

      if (accounts.some((a) => a.email.toLowerCase() === email) || email === "demo@freshhub.local") {
        msg.textContent = "An account with this email already exists. Please sign in.";
        msg.hidden = false;
        return;
      }

      accounts.push({ name, email, password });
      write("freshhub-accounts", accounts);
      localStorage.setItem("freshhub-user", JSON.stringify({ name, email }));
      location.href = "shop.html";
    });
  }
}

function catalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const search = document.getElementById("search-products");
  const filter = document.getElementById("category-filter");
  const sort = document.getElementById("sort-products");

  categories.forEach((c) => {
    filter.insertAdjacentHTML("beforeend", `<option>${c.name}</option>`);
  });

  const params = new URLSearchParams(location.search);
  if (params.has("category")) {
    filter.value = params.get("category");
  }

  function apply() {
    let list = [...products];
    if (filter.value) {
      list = list.filter((p) => p.category === filter.value);
    }
    if (search.value) {
      const term = search.value.toLowerCase();
      list = list.filter((p) => (p.name + " " + p.desc + " " + p.category).toLowerCase().includes(term));
    }
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);

    renderProducts(list, "catalog-grid");
  }

  search.addEventListener("input", apply);
  filter.addEventListener("change", apply);
  sort.addEventListener("change", apply);
  apply();
}

function deals() {
  renderProducts(
    products.filter((p) => p.tag === "Deal" || p.tag === "Popular"),
    "deals-grid"
  );
}

function cartPage() {
  const el = document.getElementById("cart-items");
  if (!el) return;

  const isSubfolder = location.pathname.includes("/pages/");
  const prodPath = isSubfolder ? "products.html" : "pages/products.html";

  function draw() {
    cart = read("freshhub-cart");

    if (!cart.length) {
      el.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛒</div>
          <h2>Your basket is empty</h2>
          <p>Add some fresh groceries and they'll show up here.</p>
          <a class="btn btn-primary" href="${prodPath}">Browse groceries</a>
        </div>
      `;
      document.getElementById("cart-summary").innerHTML = "";
      return;
    }

    el.innerHTML = cart
      .map((item) => {
        const p = products.find((x) => x.id === item.id);
        if (!p) return "";

        return `
          <div class="cart-row">
            <div class="cart-emoji">${p.icon}</div>
            <div>
              <h3>${p.name}</h3>
              <small>${money(p.price)} each</small>
              <div class="qty">
                <button data-dec="${p.id}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button data-inc="${p.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <b class="line-total">${money(p.price * item.qty)}</b>
            <button data-remove="${p.id}" class="remove-btn" aria-label="Remove item">✕</button>
          </div>
        `;
      })
      .join("");

    const total = cart.reduce((sum, x) => {
      const p = products.find((item) => item.id === x.id);
      return sum + (p ? p.price * x.qty : 0);
    }, 0);

    document.getElementById("cart-summary").innerHTML = `
      <div class="summary">
        <h2>Basket summary</h2>
        <div class="summary-line"><span>Subtotal</span><b>${money(total)}</b></div>
        <div class="summary-line"><span>Delivery</span><span>Calculated later</span></div>
        <div class="summary-line total"><span>Total</span><b>${money(total)}</b></div>
        <button class="btn btn-primary" id="checkout-btn">Place demo order</button>
        <p class="form-note">Demo only. No payment or delivery will be arranged.</p>
      </div>
    `;

    el.querySelectorAll("[data-inc]").forEach((b) => {
      b.onclick = () => changeQty(+b.dataset.inc, 1);
    });

    el.querySelectorAll("[data-dec]").forEach((b) => {
      b.onclick = () => changeQty(+b.dataset.dec, -1);
    });

    el.querySelectorAll("[data-remove]").forEach((b) => {
      b.onclick = () => {
        cart = cart.filter((x) => x.id !== +b.dataset.remove);
        write("freshhub-cart", cart);
        updateCartBadge();
        draw();
      };
    });

    document.getElementById("checkout-btn").onclick = checkout;
  }

  function changeQty(id, delta) {
    const item = cart.find((x) => x.id === id);
    if (item) item.qty += delta;
    cart = cart.filter((x) => x.qty > 0);
    write("freshhub-cart", cart);
    updateCartBadge();
    draw();
  }

  function checkout() {
    const orders = read("freshhub-orders");
    const total = cart.reduce((sum, x) => {
      const p = products.find((item) => item.id === x.id);
      return sum + (p ? p.price * x.qty : 0);
    }, 0);

    orders.unshift({
      date: new Date().toLocaleString(),
      items: cart,
      total
    });

    write("freshhub-orders", orders);
    cart = [];
    write("freshhub-cart", cart);
    updateCartBadge();
    location.href = "orders.html?placed=1";
  }

  draw();
}

function orders() {
  const el = document.getElementById("orders-list");
  if (!el) return;

  const list = read("freshhub-orders");
  const isSubfolder = location.pathname.includes("/pages/");
  const prodPath = isSubfolder ? "products.html" : "pages/products.html";

  if (new URLSearchParams(location.search).has("placed")) {
    el.insertAdjacentHTML("beforeend", `<div class="notice">Your demo grocery order has been recorded on this device.</div>`);
  }

  if (!list.length) {
    el.insertAdjacentHTML(
      "beforeend",
      `
        <div class="empty-state">
          <div class="empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>Your demo orders will appear here after checkout.</p>
          <a class="btn btn-primary" href="${prodPath}">Start shopping</a>
        </div>
      `
    );
    return;
  }

  el.insertAdjacentHTML(
    "beforeend",
    list
      .map((o) => `
        <div class="content-card">
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <h2>Order · ${o.date}</h2>
            <b>${money(o.total)}</b>
          </div>
          <p>${o.items
            .map((i) => {
              const p = products.find((x) => x.id === i.id);
              return p ? `${p.name} × ${i.qty}` : "";
            })
            .filter(Boolean)
            .join(" · ")}</p>
          <small style="color:var(--muted)">Demo order — not submitted to a real store.</small>
        </div>
      `)
      .join("")
  );
}

function demoForm() {
  document.querySelectorAll("form[data-demo]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = form.querySelector(".notice");
      if (msg) {
        msg.textContent = "Thanks! This demo form was validated locally. No account or message was sent.";
        msg.hidden = false;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;

  header();
  footer();
  home();
  shop();
  catalog();
  deals();
  cartPage();
  orders();
  demoForm();
  authForms();
});