// 3D effects: hero ring, card tilt, modal flip and gallery cube turn.
// Kept apart from the shop logic; the shop works without this file.
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Hero ring ---------- */
  function buildRing() {
    const ring = document.getElementById("ring");
    const stage = document.getElementById("ringStage");
    if (!ring || !window.Shop) return;
    // Use each product's "hero" photo so the carousel doesn't repeat the card photos below it.
    const items = window.Shop.products.map((p) => {
      const imgs = window.Shop.imagesOf(p);
      return { p, img: imgs[p.hero] || imgs[0] };
    });
    const n = items.length;
    ring.innerHTML = items
      .map(({ p, img }) => `<button class="ring-item" type="button" data-id="${p.id}" aria-label="View ${p.name.replace(/"/g, "")}">
        <img src="${img.src}" alt="" width="${img.w}" height="${img.h}" decoding="async"><span>${p.name}</span></button>`)
      .join("");
    const faces = [...ring.children];

    let radius = 0, angle = 0, velocity = 0, dragging = false, moved = 0, lastX = 0, paused = false;
    const layout = () => {
      const w = ring.offsetWidth;
      radius = Math.round(w / 2 / Math.tan(Math.PI / n)) + 18;
      faces.forEach((f, i) => { f.style.transform = `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)`; });
    };
    layout();
    addEventListener("resize", layout);

    const draw = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
      faces.forEach((f, i) => {
        // Sheen peaks as a face turns toward the viewer.
        const a = (((i * 360) / n + angle) % 360 + 360) % 360;
        const facing = Math.cos((a * Math.PI) / 180);
        f.style.setProperty("--sheen", Math.max(0, facing - 0.6) * 2.5);
      });
    };

    const tick = () => {
      if (!dragging) {
        if (Math.abs(velocity) > 0.02) { angle += velocity; velocity *= 0.95; }
        else if (!reduce.matches && !paused) angle -= 0.12;
      }
      draw();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    stage.addEventListener("pointerdown", (e) => {
      dragging = true; moved = 0; lastX = e.clientX; velocity = 0;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX; moved += Math.abs(dx);
      angle += dx * 0.35; velocity = dx * 0.35;
    });
    const end = (e) => {
      if (!dragging) return;
      dragging = false;
      if (moved < 6) {
        // A tap, not a drag: open the product under the pointer.
        stage.releasePointerCapture(e.pointerId);
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const face = el && el.closest(".ring-item");
        if (face) window.Shop.openProduct(face.dataset.id, face);
      }
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", () => { dragging = false; });
    stage.addEventListener("mouseenter", () => { paused = true; });
    stage.addEventListener("mouseleave", () => { paused = false; });
    // Keyboard: Enter on a focused face opens it.
    ring.addEventListener("keydown", (e) => {
      const face = e.target.closest(".ring-item");
      if (face && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); window.Shop.openProduct(face.dataset.id, face); }
    });
    // Turn the focused face to the front.
    ring.addEventListener("focusin", (e) => {
      const i = faces.indexOf(e.target.closest(".ring-item"));
      if (i >= 0) { angle = -(360 / n) * i; velocity = 0; }
    });
  }

  /* ---------- Card tilt ---------- */
  function setupCards() {
    if (reduce.matches) return;
    document.querySelectorAll(".card").forEach((card, i) => {
      if (card.dataset.fx) return;
      card.dataset.fx = "1";
      if (!finePointer) {
        card.classList.add("float");
        card.style.setProperty("--delay", `${(i % 4) * -1.2}s`);
        return;
      }
      card.classList.add("tilt");
      const glare = document.createElement("span");
      glare.className = "glare";
      card.appendChild(glare);
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add("active");
        card.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg) translateZ(8px)`;
        card.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        card.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("active");
        card.style.transform = "";
      });
    });
  }

  /* ---------- Modal flip and gallery cube ---------- */
  function openFrom(fromEl, modal) {
    modal.classList.remove("flip-in");
    if (reduce.matches) return;
    if (fromEl && fromEl.getBoundingClientRect) {
      const a = fromEl.getBoundingClientRect();
      const dx = a.left + a.width / 2 - innerWidth / 2;
      const dy = a.top + a.height / 2 - innerHeight / 2;
      modal.style.setProperty("--dx", `${dx}px`);
      modal.style.setProperty("--dy", `${dy}px`);
    } else {
      modal.style.setProperty("--dx", "0px");
      modal.style.setProperty("--dy", "0px");
    }
    void modal.offsetWidth;
    modal.classList.add("flip-in");
  }

  function cubeSwap(wrap, dir, swap) {
    const img = wrap.querySelector("img");
    if (reduce.matches || !img) return swap();
    const side = dir > 0 ? "next" : "prev";
    img.style.setProperty("--depth", `${-wrap.offsetWidth / 2}px`);
    img.className = `cube-out-${side}`;
    img.addEventListener("animationend", function out() {
      img.removeEventListener("animationend", out);
      swap();
      img.className = `cube-in-${side}`;
      img.addEventListener("animationend", function inn() {
        img.removeEventListener("animationend", inn);
        img.className = "";
      });
    });
  }

  window.Effects3D = { openFrom, cubeSwap };
  buildRing();
  setupCards();
  document.addEventListener("grid:rendered", setupCards);
})();
