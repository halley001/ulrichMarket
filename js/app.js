(() => {
  "use strict";
  const SHOP = window.SHOP || {};
  const PRODUCTS = window.PRODUCTS || [];
  const PLACEHOLDER = { src: "img/placeholder.svg", alt: "Photo coming soon", w: 600, h: 600 };
  const CART_KEY = "ulrichmarket-cart-v1";
  const $ = (s, el = document) => el.querySelector(s);

  const money = new Intl.NumberFormat(SHOP.locale || "fr-FR", {
    style: "currency", currency: SHOP.currency || "XAF", maximumFractionDigits: 0,
  });
  const fmt = (n) => money.format(n);
  // WhatsApp message amounts: "12.000 FCFA" (dot separator) so chat apps never wrap a number across lines.
  const fmtMsg = (n) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} FCFA`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const imagesOf = (p) => (p.images && p.images.length ? p.images : [PLACEHOLDER]);
  const variantsOf = (p) => p.variants || [];

  function priceLabel(p) {
    const vs = variantsOf(p);
    if (vs.length) {
      const priced = vs.map((v) => v.price).filter((x) => x > 0);
      if (!priced.length) return { text: "Price on request", request: true };
      const min = Math.min(...priced);
      const same = priced.length === vs.length && priced.every((x) => x === min);
      return { text: (same ? "" : "From ") + fmt(min), request: false };
    }
    return p.price > 0 ? { text: fmt(p.price), request: false } : { text: "Price on request", request: true };
  }

  /* ---------- Cart (localStorage, falls back to memory) ---------- */
  let memoryCart = [];
  const store = {
    load() {
      try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return memoryCart; }
    },
    save(items) {
      memoryCart = items;
      try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch { /* private mode */ }
    },
  };
  // Drop items whose product no longer exists.
  let cart = store.load().filter((i) => byId[i.id]);

  function unitPrice(item) {
    const p = byId[item.id];
    if (item.variant) {
      const v = variantsOf(p).find((x) => x.name === item.variant);
      return v ? v.price : 0;
    }
    return p.price || 0;
  }

  function addToCart(id, variant, qty) {
    const found = cart.find((i) => i.id === id && i.variant === variant);
    if (found) found.qty += qty; else cart.push({ id, variant, qty });
    store.save(cart);
    renderCart(true);
  }
  function setQty(index, qty) {
    if (qty < 1) cart.splice(index, 1); else cart[index].qty = qty;
    store.save(cart);
    renderCart();
  }

  /* ---------- Product grid ---------- */
  const grid = $("#grid");
  const filters = $("#filters");
  let activeCat = "All";

  function renderFilters() {
    const cats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    filters.innerHTML = cats
      .map((c) => `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="${c === activeCat}">${esc(c)}</button>`)
      .join("");
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderFilters();
    renderGrid();
  });

  function renderGrid() {
    const list = PRODUCTS.filter((p) => activeCat === "All" || p.category === activeCat);
    grid.innerHTML = list
      .map((p) => {
        const img = imagesOf(p)[0];
        const pl = priceLabel(p);
        const count = p.images ? p.images.length : 0;
        return `<button class="card" type="button" data-id="${esc(p.id)}" aria-label="${esc(p.name)}, ${esc(pl.text)}">
          ${count > 1 ? `<span class="badge">${count} photos</span>` : ""}
          <div class="card-img"><img src="${esc(img.src)}" alt="${esc(img.alt)}" width="${img.w}" height="${img.h}" loading="lazy" decoding="async"></div>
          <div class="card-body">
            <span class="card-name">${esc(p.name)}</span>
            <span class="price${pl.request ? " request" : ""}">${esc(pl.text)}</span>
          </div>
        </button>`;
      })
      .join("");
    document.dispatchEvent(new CustomEvent("grid:rendered"));
  }
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProduct(card.dataset.id, card);
  });

  /* ---------- Product modal ---------- */
  const modal = $("#modal");
  const m = {
    main: $("#mMain"), thumbs: $("#mThumbs"), cat: $("#mCat"), name: $("#mName"),
    price: $("#mPrice"), desc: $("#mDesc"), variants: $("#mVariants"), qty: $("#mQty"),
  };
  let cur = null; // { p, imgIndex, variant, qty }
  let lastFocus = null;

  function showImage(i, dir = 0) {
    const imgs = imagesOf(cur.p);
    cur.imgIndex = (i + imgs.length) % imgs.length;
    const img = imgs[cur.imgIndex];
    const swap = () => {
      m.main.src = img.src; m.main.alt = img.alt; m.main.width = img.w; m.main.height = img.h;
    };
    if (dir && window.Effects3D) window.Effects3D.cubeSwap($("#mMainWrap"), dir, swap); else swap();
    [...m.thumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === cur.imgIndex));
    const single = imgs.length < 2;
    $("#mPrev").hidden = single; $("#mNext").hidden = single;
  }

  function updateModalPrice() {
    const p = cur.p;
    let pl;
    if (cur.variant) {
      const v = variantsOf(p).find((x) => x.name === cur.variant);
      pl = v.price > 0 ? { text: fmt(v.price), request: false } : { text: "Price on request", request: true };
    } else pl = priceLabel(p);
    m.price.textContent = pl.text;
    m.price.className = "price big" + (pl.request ? " request" : "");
  }

  function openProduct(id, fromEl) {
    const p = byId[id];
    if (!p) return;
    lastFocus = document.activeElement;
    const vs = variantsOf(p);
    cur = { p, imgIndex: 0, variant: vs.length ? vs[0].name : null, qty: 1 };
    m.cat.textContent = p.category;
    m.name.textContent = p.name;
    m.desc.textContent = p.description;
    m.qty.textContent = "1";
    m.thumbs.innerHTML = imagesOf(p)
      .map((img, k) => `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${esc(img.src)}" alt="" width="58" height="58" loading="lazy"></button>`)
      .join("");
    m.thumbs.hidden = imagesOf(p).length < 2;
    m.variants.innerHTML = vs
      .map((v) => `<button type="button" class="chip" data-v="${esc(v.name)}" aria-pressed="${v.name === cur.variant}">${esc(v.name)}<small>${v.price > 0 ? esc(fmt(v.price)) : "Price on request"}</small></button>`)
      .join("");
    showImage(vs.length && vs[0].img != null ? vs[0].img : 0);
    updateModalPrice();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.Effects3D) window.Effects3D.openFrom(fromEl, $(".modal", modal));
    $(".close", modal).focus();
  }

  m.thumbs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]");
    if (b) { const k = +b.dataset.k; showImage(k, k > cur.imgIndex ? 1 : -1); }
  });
  m.variants.addEventListener("click", (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    cur.variant = b.dataset.v;
    [...m.variants.children].forEach((c) => c.setAttribute("aria-pressed", c === b));
    const v = variantsOf(cur.p).find((x) => x.name === cur.variant);
    if (v && v.img != null && v.img !== cur.imgIndex) showImage(v.img, v.img > cur.imgIndex ? 1 : -1);
    updateModalPrice();
  });
  $("#mPrev").addEventListener("click", () => showImage(cur.imgIndex - 1, -1));
  $("#mNext").addEventListener("click", () => showImage(cur.imgIndex + 1, 1));
  $("#mMinus").addEventListener("click", () => { cur.qty = Math.max(1, cur.qty - 1); m.qty.textContent = cur.qty; });
  $("#mPlus").addEventListener("click", () => { cur.qty = Math.min(99, cur.qty + 1); m.qty.textContent = cur.qty; });
  $("#mAdd").addEventListener("click", () => {
    addToCart(cur.p.id, cur.variant, cur.qty);
    closeOverlay(modal);
    toast(`Added to cart: ${cur.p.name}`);
  });

  // Swipe between photos on touch screens.
  let touchX = null;
  $("#mMainWrap").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $("#mMainWrap").addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showImage(cur.imgIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- Cart drawer ---------- */
  const drawer = $("#cart");
  const waBtn = $("#waOrder");

  function orderMessage() {
    const lines = [`Hello ${SHOP.name || ""}, I would like to order:`, ""];
    let total = 0, unpriced = false;
    cart.forEach((i, n) => {
      const p = byId[i.id];
      const u = unitPrice(i);
      const name = p.name + (i.variant ? ` – ${i.variant}` : "");
      if (u > 0) { total += u * i.qty; lines.push(`${n + 1}. ${name} × ${i.qty} = ${fmtMsg(u * i.qty)}`); }
      else { unpriced = true; lines.push(`${n + 1}. ${name} × ${i.qty} (price to confirm)`); }
    });
    lines.push("", `Total: ${fmtMsg(total)}${unpriced ? " + items with price to confirm" : ""}`);
    return { text: lines.join("\n"), total, unpriced };
  }

  function renderCart(bump = false) {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const badge = $("#cartCount");
    badge.textContent = count;
    if (bump) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }

    const box = $("#cartItems");
    if (!cart.length) {
      box.innerHTML = `<p class="empty">Your cart is empty.<br>Add a product to start your order.</p>`;
    } else {
      box.innerHTML = cart
        .map((i, k) => {
          const p = byId[i.id];
          // Show the photo of the chosen style, not just the product's main photo.
          const v = i.variant && variantsOf(p).find((x) => x.name === i.variant);
          const img = imagesOf(p)[v && v.img != null ? v.img : 0] || imagesOf(p)[0];
          const u = unitPrice(i);
          return `<div class="cart-item">
            <img src="${esc(img.src)}" alt="" width="60" height="60" loading="lazy">
            <div>
              <div class="t">${esc(p.name)}</div>
              ${i.variant ? `<div class="v">${esc(i.variant)}</div>` : ""}
              <div class="qty">
                <button class="icon-btn" data-k="${k}" data-d="-1" aria-label="Decrease quantity">&minus;</button>
                <span>${i.qty}</span>
                <button class="icon-btn" data-k="${k}" data-d="1" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="end">
              <span class="line-total${u > 0 ? "" : " request"}">${u > 0 ? esc(fmt(u * i.qty)) : "Price on request"}</span>
              <button class="remove" data-rm="${k}" aria-label="Remove ${esc(p.name)}">Remove</button>
            </div>
          </div>`;
        })
        .join("");
    }

    const { text, total, unpriced } = orderMessage();
    $("#cartTotal").textContent = fmt(total);
    const notes = [];
    if (unpriced) notes.push("Some items have no price yet. We'll confirm it on WhatsApp.");
    if (!SHOP.whatsappNumber) notes.push("WhatsApp ordering isn't set up yet: add the shop number in js/config.js.");
    $("#cartNote").textContent = notes.join(" ");

    const ready = cart.length && SHOP.whatsappNumber;
    waBtn.href = ready ? `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}` : "#";
    waBtn.setAttribute("aria-disabled", ready ? "false" : "true");
  }

  $("#cartItems").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]");
    if (rm) return setQty(+rm.dataset.rm, 0);
    const b = e.target.closest("[data-d]");
    if (b) { const k = +b.dataset.k; setQty(k, cart[k].qty + +b.dataset.d); }
  });
  $("#cartOpen").addEventListener("click", () => {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    $("[data-close]", drawer).focus();
  });

  /* ---------- Overlays ---------- */
  function closeOverlay(el) {
    el.hidden = true;
    if (modal.hidden && drawer.hidden) document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  [modal, drawer].forEach((el) =>
    el.addEventListener("click", (e) => {
      if (e.target === el || e.target.closest("[data-close]")) closeOverlay(el);
    })
  );
  document.addEventListener("keydown", (e) => {
    const open = !modal.hidden ? modal : !drawer.hidden ? drawer : null;
    if (!open) return;
    if (e.key === "Escape") closeOverlay(open);
    if (open === modal && e.key === "ArrowRight") showImage(cur.imgIndex + 1, 1);
    if (open === modal && e.key === "ArrowLeft") showImage(cur.imgIndex - 1, -1);
    if (e.key === "Tab") {
      // Keep focus inside the open dialog.
      const f = [...open.querySelectorAll("button:not([hidden]), a[href]")].filter((x) => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- SEO: structured data ---------- */
  function addStructuredData() {
    const base = location.href.split("#")[0].replace(/[^/]*$/, "");
    const items = PRODUCTS.map((p) => {
      const d = {
        "@type": "Product", name: p.name, description: p.description, category: p.category,
        image: (p.images || []).map((i) => base + i.src),
      };
      const prices = variantsOf(p).length ? variantsOf(p).map((v) => v.price).filter((x) => x > 0) : p.price > 0 ? [p.price] : [];
      if (prices.length) {
        d.offers = prices.length > 1
          ? { "@type": "AggregateOffer", priceCurrency: SHOP.currency, lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length }
          : { "@type": "Offer", priceCurrency: SHOP.currency, price: prices[0], availability: "https://schema.org/InStock" };
      }
      return d;
    });
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: SHOP.name, itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })) });
    document.head.appendChild(s);
  }

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  const fw = $("#footerWa");
  if (SHOP.whatsappNumber) fw.href = `https://wa.me/${SHOP.whatsappNumber}`; else fw.hidden = true;
  if (SHOP.tiktokUrl) { const ft = $("#footerTt"); ft.href = SHOP.tiktokUrl; ft.hidden = false; }
  renderFilters();
  renderGrid();
  renderCart();
  addStructuredData();

  window.Shop = { openProduct, products: PRODUCTS, imagesOf };
})();
