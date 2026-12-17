(function () {
  function initApp() {
    const PANADERIA_ITEMS = [
      // PANADERÍA
      {
        id: "pre-pizza-lalos",
        name: "Pre Pizza Lalos (8 porciones)",
        category: "panaderia",
        categoryLabel: "PANADERÍA",
        price: 10.5,
        img: "img/panaderia1.JPG",
        desc: "Base de pizza lista para hornear en casa (240 g, 8 porciones)."
      },
      {
        id: "pan-multigrano-lalos",
        name: "Pan de molde Multi Grano",
        category: "panaderia",
        categoryLabel: "PANADERÍA",
        price: 9.5,
        img: "img/panaderia2.jpg",
        desc: "Pan de molde con ajonjolí, linaza y avena para desayunos nutritivos."
      },
      {
        id: "pan-masa-madre-lalos",
        name: "Pan de molde Masa Madre",
        category: "panaderia",
        categoryLabel: "PANADERÍA",
        price: 11.0,
        img: "img/panaderia3.JPG",
        desc: "Fermentación natural con masa madre, textura suave y sabor artesanal."
      },

      // TORTAS (nuevas imágenes de img/)
      {
        id: "torta-chocolate",
        name: "Torta de Chocolate",
        category: "tortas",
        categoryLabel: "TORTAS",
        price: 45.0,
        img: "img/torta de chocolate .png",
        desc: "Bizcocho húmedo de cacao con cobertura de chocolate ideal para celebraciones."
      },
      {
        id: "torta-helada",
        name: "Torta Helada",
        category: "tortas",
        categoryLabel: "TORTAS",
        price: 38.0,
        img: "img/torta helada.png",
        desc: "Clásica torta helada refrescante con gelatina y base suave."
      },
      {
        id: "torta-moka",
        name: "Torta Moka",
        category: "tortas",
        categoryLabel: "TORTAS",
        price: 42.0,
        img: "img/torta moka.png",
        desc: "Combinación equilibrada de café y crema suave para compartir en familia."
      },

      // PIZZAS (nuevas imágenes de img/)
      {
        id: "pizza-americana",
        name: "Pizza Americana",
        category: "pizzas",
        categoryLabel: "PIZZAS",
        price: 28.0,
        img: "img/pizzaamrecana.png",
        desc: "Masa artesanal con salsa de tomate, queso fundido y jamón."
      },
      {
        id: "pizza-hawaiana",
        name: "Pizza Hawaiana",
        category: "pizzas",
        categoryLabel: "PIZZAS",
        price: 28.0,
        img: "img/pizzahawaiana.jpg",
        desc: "Queso derretido, jamón y piña horneada al punto."
      },

      // PASTAS (nuevas imágenes de img/)
      {
        id: "pasta-fettuccini-alfredo",
        name: "Fettuccini Alfredo",
        category: "pastas",
        categoryLabel: "PASTAS",
        price: 22.0,
        img: "img/pasta_fetuccini alfredo.png",
        desc: "Fettuccini en salsa cremosa al estilo Alfredo recién preparado."
      },
      {
        id: "pasta-fettuccino-bolognesa",
        name: "Fettuccini Bolognesa",
        category: "pastas",
        categoryLabel: "PASTAS",
        price: 24.0,
        img: "img/pasta_fetuccino bolognesaa.png",
        desc: "Pasta con salsa bolognesa casera y condimentos tradicionales."
      }
    ];

    const CATERING_ITEMS = [
      {
        id: "catering-empresarial",
        name: "Catering Empresarial",
        category: "catering",
        categoryLabel: "CATERING",
        price: 180.0,
        img: "img/catring_empresas.jpg",
        desc: "Mesa de bocaditos dulces y salados para eventos corporativos y reuniones."
      },
      {
        id: "catering-bodas",
        name: "Catering para Bodas",
        category: "catering",
        categoryLabel: "CATERING",
        price: 450.0,
        img: "img/cateringboda.jpg",
        desc: "Montaje completo con empanadas, postres en copa, alfajores y torta."
      },
      {
        id: "catering-coffee-break",
        name: "Catering Coffee Break",
        category: "catering",
        categoryLabel: "CATERING",
        price: 140.0,
        img: "img/catering1.jpg",
        desc: "Tartaletas de kiwi, volovanes de lúcuma y estación de bocaditos."
      },
      {
        id: "catering-familiar",
        name: "Catering Familiar",
        category: "catering",
        categoryLabel: "CATERING",
        price: 160.0,
        img: "img/catering2.jpg",
        desc: "Estación móvil con bebidas calientes, sándwiches y bocaditos para grupos."
      }
    ];

    const ALL_ITEMS = [...PANADERIA_ITEMS, ...CATERING_ITEMS];

    const KEYS = {
      favs: "lalos_favs_v4",
      cart: "lalos_cart_v4",
      clients: "lalos_clients_v4",
      session: "lalos_session_v4",
      orders: "lalos_orders_v4"
    };

    function readJSON(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }

    function writeJSON(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {}
    }

    let favorites = readJSON(KEYS.favs, []);
    let cart = readJSON(KEYS.cart, []);
    let clients = readJSON(KEYS.clients, []);
    let currentClient = readJSON(KEYS.session, null);
    let orders = readJSON(KEYS.orders, []);

    let currentView = "inicio";
    let panFilter = "todos";
    let catFilter = "todos";
    let searchQuery = "";
    let pendingQtyItem = null;
    let currentQty = 1;
    let isAdminLoggedIn = false;

    function formatMoney(num) {
      return "S/ " + Number(num || 0).toFixed(2);
    }

    function showToast(msg) {
      const box = document.getElementById("toast-container");
      if (!box) return;
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 2500);
    }

    // ===== CUENTA DE CLIENTE (REGISTRO Y LOGIN) =====
    const authBackdrop = document.getElementById("auth-modal-backdrop");
    const accountBtnLabel = document.getElementById("account-btn-label");
    const regBox = document.getElementById("register-form-box");
    const logBox = document.getElementById("login-form-box");
    const tabReg = document.getElementById("tab-register-mode");
    const tabLog = document.getElementById("tab-login-mode");
    const activeClientBox = document.getElementById("active-client-box");
    const activeClientInfo = document.getElementById("active-client-info");

    function updateAccountUI() {
      if (accountBtnLabel) {
        accountBtnLabel.textContent = currentClient ? currentClient.name.split(" ")[0] : "Cuenta";
      }
      if (activeClientBox && activeClientInfo) {
        if (currentClient) {
          activeClientBox.style.display = "block";
          activeClientInfo.innerHTML = `Sesión iniciada como <strong>${currentClient.name}</strong> (${currentClient.email})`;
        } else {
          activeClientBox.style.display = "none";
          activeClientInfo.textContent = "";
        }
      }
    }

    function openAuthModal(mode) {
      if (mode === "login") {
        if (regBox) regBox.style.display = "none";
        if (logBox) logBox.style.display = "block";
        tabReg?.classList.remove("active");
        tabLog?.classList.add("active");
      } else {
        if (regBox) regBox.style.display = "block";
        if (logBox) logBox.style.display = "none";
        tabReg?.classList.add("active");
        tabLog?.classList.remove("active");
      }
      updateAccountUI();
      authBackdrop?.classList.add("open");
    }

    function closeAuthModal() {
      authBackdrop?.classList.remove("open");
    }

    document.getElementById("open-auth-btn")?.addEventListener("click", () => openAuthModal("register"));
    document.getElementById("hero-register-btn")?.addEventListener("click", () => openAuthModal("register"));
    document.getElementById("auth-modal-close")?.addEventListener("click", closeAuthModal);
    tabReg?.addEventListener("click", () => openAuthModal("register"));
    tabLog?.addEventListener("click", () => openAuthModal("login"));

    document.getElementById("btn-register-client")?.addEventListener("click", () => {
      const name = (document.getElementById("reg-name")?.value || "").trim();
      const phone = (document.getElementById("reg-phone")?.value || "").replace(/\D/g, "");
      const email = (document.getElementById("reg-email")?.value || "").trim().toLowerCase();
      const password = document.getElementById("reg-password")?.value || "";
      const errEl = document.getElementById("auth-error-msg");
      if (errEl) errEl.textContent = "";

      if (name.length < 3) {
        if (errEl) errEl.textContent = "Ingresa tu nombre completo (mínimo 3 caracteres).";
        return;
      }
      if (phone.length < 9) {
        if (errEl) errEl.textContent = "Ingresa un teléfono válido de al menos 9 dígitos.";
        return;
      }
      if (!email || email.indexOf("@") === -1) {
        if (errEl) errEl.textContent = "Ingresa un correo electrónico válido.";
        return;
      }
      if (password.length < 6) {
        if (errEl) errEl.textContent = "La contraseña debe tener al menos 6 caracteres.";
        return;
      }
      if (clients.some((c) => c.email === email)) {
        if (errEl) errEl.textContent = "Ese correo ya está registrado. Cambia a 'Iniciar sesión'.";
        return;
      }

      clients.push({ name, phone, email, password });
      currentClient = { name, phone, email };
      writeJSON(KEYS.clients, clients);
      writeJSON(KEYS.session, currentClient);
      updateAccountUI();
      closeAuthModal();
      showToast("Cuenta creada: " + name);
    });

    document.getElementById("btn-login-client")?.addEventListener("click", () => {
      const email = (document.getElementById("login-email")?.value || "").trim().toLowerCase();
      const password = document.getElementById("login-password")?.value || "";
      const errEl = document.getElementById("login-error-msg");
      if (errEl) errEl.textContent = "";

      const found = clients.find((c) => c.email === email && c.password === password);
      if (!found) {
        if (errEl) errEl.textContent = "Correo o contraseña incorrectos.";
        return;
      }

      currentClient = { name: found.name, phone: found.phone, email: found.email };
      writeJSON(KEYS.session, currentClient);
      updateAccountUI();
      closeAuthModal();
      showToast("Bienvenido, " + found.name);
    });

    document.getElementById("btn-logout-client")?.addEventListener("click", () => {
      currentClient = null;
      writeJSON(KEYS.session, null);
      updateAccountUI();
      showToast("Sesión de cliente cerrada");
    });

    // ===== VISTAS / VENTANAS =====
    function syncChips() {
      document.querySelectorAll("#panaderia-chips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.panFilter === panFilter);
      });
      document.querySelectorAll("#catering-chips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.catFilter === catFilter);
      });
    }

    function buildCardHTML(item) {
      const isFav = favorites.indexOf(item.id) !== -1;
      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="${item.img}" alt="${item.name}" />
            <button type="button" class="fav-btn-card" data-fav-id="${item.id}" aria-label="Favorito ${item.name}">
              ${isFav ? "❤️" : "🤍"}
            </button>
          </div>
          <div class="product-body">
            <span class="product-cat-label">${item.categoryLabel}</span>
            <h3 class="product-title">${item.name}</h3>
            <p class="product-desc">${item.desc}</p>
            <div class="product-footer">
              <span class="product-price">${formatMoney(item.price)}</span>
              <button type="button" class="btn-add-cart" data-add-id="${item.id}">Añadir al carrito</button>
            </div>
          </div>
        </article>
      `;
    }

    function renderPanaderia() {
      const grid = document.getElementById("panaderia-grid");
      if (!grid) return;
      const q = searchQuery.trim().toLowerCase();
      const list = PANADERIA_ITEMS.filter((item) => {
        if (panFilter === "favoritos" && favorites.indexOf(item.id) === -1) return false;
        if (
          panFilter !== "todos" &&
          panFilter !== "favoritos" &&
          item.category !== panFilter
        ) {
          return false;
        }
        if (
          q &&
          item.name.toLowerCase().indexOf(q) === -1 &&
          item.desc.toLowerCase().indexOf(q) === -1 &&
          item.categoryLabel.toLowerCase().indexOf(q) === -1
        ) {
          return false;
        }
        return true;
      });
      grid.innerHTML = list.length
        ? list.map(buildCardHTML).join("")
        : `<p class="empty-catalog-msg">No hay productos con ese filtro.</p>`;
    }

    function renderCatering() {
      const grid = document.getElementById("catering-grid");
      if (!grid) return;
      const q = searchQuery.trim().toLowerCase();
      const list = CATERING_ITEMS.filter((item) => {
        if (catFilter === "favoritos" && favorites.indexOf(item.id) === -1) return false;
        if (
          q &&
          item.name.toLowerCase().indexOf(q) === -1 &&
          item.desc.toLowerCase().indexOf(q) === -1
        ) {
          return false;
        }
        return true;
      });
      grid.innerHTML = list.length
        ? list.map(buildCardHTML).join("")
        : `<p class="empty-catalog-msg">No hay servicios con ese filtro.</p>`;
    }

    function switchView(viewName, presetCategory) {
      const valid = ["inicio", "panaderia", "catering", "nosotros", "ubicacion", "admin"];
      currentView = valid.indexOf(viewName) !== -1 ? viewName : "inicio";

      document.querySelectorAll(".page-view").forEach((sec) => {
        sec.classList.toggle("active", sec.id === "view-" + currentView);
      });
      document.querySelectorAll(".nav-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.viewTarget === currentView);
      });

      if (currentView === "panaderia") {
        if (presetCategory) {
          panFilter = presetCategory;
          syncChips();
        }
        renderPanaderia();
      } else if (currentView === "catering") {
        renderCatering();
      } else if (currentView === "admin") {
        renderAdminPanel();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.addEventListener("click", (e) => {
      const dropdown = document.getElementById("categories-dropdown");
      const menu = document.getElementById("categories-menu");
      if (dropdown && menu && !dropdown.contains(e.target)) {
        menu.classList.remove("open");
        document.getElementById("categories-toggle")?.setAttribute("aria-expanded", "false");
      }

      const navTarget = e.target.closest("[data-view-target]");
      if (navTarget) {
        e.preventDefault();
        switchView(navTarget.dataset.viewTarget, navTarget.dataset.catPreset || null);
        menu?.classList.remove("open");
        document.getElementById("categories-toggle")?.setAttribute("aria-expanded", "false");
        return;
      }

      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        const id = favBtn.dataset.favId;
        const idx = favorites.indexOf(id);
        if (idx !== -1) {
          favorites.splice(idx, 1);
          showToast("Quitado de favoritos");
        } else {
          favorites.push(id);
          showToast("Añadido a favoritos ❤️");
        }
        writeJSON(KEYS.favs, favorites);
        document.getElementById("fav-count").textContent = String(favorites.length);
        renderPanaderia();
        renderCatering();
        return;
      }

      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        const item = ALL_ITEMS.find((p) => p.id === addBtn.dataset.addId);
        if (item && item.price !== null) openQtyModal(item);
      }
    });

    document.getElementById("categories-toggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const menu = document.getElementById("categories-menu");
      const isOpen = menu?.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", String(Boolean(isOpen)));
    });

    document.getElementById("panaderia-chips")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      panFilter = chip.dataset.panFilter;
      syncChips();
      renderPanaderia();
    });

    document.getElementById("catering-chips")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      catFilter = chip.dataset.catFilter;
      syncChips();
      renderCatering();
    });

    document.getElementById("toggle-fav-only-btn")?.addEventListener("click", () => {
      if (currentView === "catering") {
        catFilter = catFilter === "favoritos" ? "todos" : "favoritos";
        syncChips();
        renderCatering();
      } else {
        panFilter = "favoritos";
        syncChips();
        switchView("panaderia", "favoritos");
      }
    });

    // ===== MODAL CANTIDAD =====
    function openQtyModal(item) {
      pendingQtyItem = item;
      currentQty = 1;
      document.getElementById("qty-modal-img").src = item.img;
      document.getElementById("qty-modal-cat").textContent = item.categoryLabel;
      document.getElementById("qty-modal-title").textContent = item.name;
      document.getElementById("qty-modal-price").textContent = formatMoney(item.price);
      document.getElementById("qty-value").textContent = "1";
      document.getElementById("qty-subtotal-preview").textContent = "Subtotal: " + formatMoney(item.price);
      document.getElementById("qty-modal-backdrop").classList.add("open");
    }

    function closeQtyModal() {
      document.getElementById("qty-modal-backdrop").classList.remove("open");
      pendingQtyItem = null;
    }

    document.getElementById("qty-minus")?.addEventListener("click", () => {
      if (currentQty > 1 && pendingQtyItem) {
        currentQty--;
        document.getElementById("qty-value").textContent = String(currentQty);
        document.getElementById("qty-subtotal-preview").textContent =
          "Subtotal: " + formatMoney(pendingQtyItem.price * currentQty);
      }
    });

    document.getElementById("qty-plus")?.addEventListener("click", () => {
      if (pendingQtyItem) {
        currentQty++;
        document.getElementById("qty-value").textContent = String(currentQty);
        document.getElementById("qty-subtotal-preview").textContent =
          "Subtotal: " + formatMoney(pendingQtyItem.price * currentQty);
      }
    });

    document.getElementById("qty-modal-close")?.addEventListener("click", closeQtyModal);

    document.getElementById("confirm-add-cart")?.addEventListener("click", () => {
      if (!pendingQtyItem) return;
      const found = cart.find((c) => c.id === pendingQtyItem.id);
      if (found) found.qty += currentQty;
      else
        cart.push({
          id: pendingQtyItem.id,
          name: pendingQtyItem.name,
          price: pendingQtyItem.price,
          img: pendingQtyItem.img,
          qty: currentQty
        });
      writeJSON(KEYS.cart, cart);
      updateCartUI();
      showToast("Añadido: " + currentQty + " × " + pendingQtyItem.name);
      closeQtyModal();
    });

    // ===== CARRITO =====
    function getSubtotal() {
      return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    }

    function updateCartUI() {
      const units = cart.reduce((sum, i) => sum + i.qty, 0);
      const sub = getSubtotal();
      document.getElementById("cart-count").textContent = String(units);
      document.getElementById("cart-subtotal").textContent = formatMoney(sub);
      document.getElementById("drawer-subtotal").textContent = formatMoney(sub);
      document.getElementById("open-checkout-btn").disabled = cart.length === 0;

      const listEl = document.getElementById("cart-items-list");
      if (!cart.length) {
        listEl.innerHTML = `<p class="empty-cart-msg">Tu carrito está vacío. Añade un producto de la carta o Catering.</p>`;
        return;
      }

      listEl.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item-row">
            <img src="${item.img}" alt="${item.name}" />
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <span>${formatMoney(item.price)} c/u</span>
              <div class="cart-item-controls">
                <button type="button" data-dec="${item.id}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-inc="${item.id}">+</button>
                <button type="button" class="remove-item-btn" data-del="${item.id}">🗑</button>
              </div>
            </div>
            <strong>${formatMoney(item.price * item.qty)}</strong>
          </div>
        `
        )
        .join("");
    }

    document.getElementById("open-cart-btn")?.addEventListener("click", () => {
      document.getElementById("cart-drawer-backdrop").classList.add("open");
    });

    document.getElementById("cart-drawer-close")?.addEventListener("click", () => {
      document.getElementById("cart-drawer-backdrop").classList.remove("open");
    });

    document.getElementById("cart-items-list")?.addEventListener("click", (e) => {
      if (e.target.dataset.dec) {
        const it = cart.find((c) => c.id === e.target.dataset.dec);
        if (it) {
          if (it.qty > 1) it.qty--;
          else cart = cart.filter((c) => c.id !== it.id);
          writeJSON(KEYS.cart, cart);
          updateCartUI();
        }
      } else if (e.target.dataset.inc) {
        const it = cart.find((c) => c.id === e.target.dataset.inc);
        if (it) {
          it.qty++;
          writeJSON(KEYS.cart, cart);
          updateCartUI();
        }
      } else if (e.target.dataset.del) {
        cart = cart.filter((c) => c.id !== e.target.dataset.del);
        writeJSON(KEYS.cart, cart);
        updateCartUI();
      }
    });

    // ===== PASARELA DE PAGO (4 PASOS) =====
    function getDeliveryCost() {
      const mode = document.querySelector('input[name="delivery-type"]:checked').value;
      if (mode === "recojo") return 0;
      return getSubtotal() >= 50 ? 0 : 5;
    }

    function goToStep(stepNum) {
      document.querySelectorAll(".checkout-step").forEach((el, idx) => {
        el.classList.toggle("active", idx + 1 === stepNum);
      });
      document.querySelectorAll(".step-pill").forEach((p) => {
        p.classList.toggle("active", Number(p.dataset.step) <= stepNum);
      });

      if (stepNum === 2) {
        document.getElementById("delivery-cost-label").textContent =
          getSubtotal() >= 50 ? "Gratis (S/ 0.00)" : "S/ 5.00 (Gratis desde S/ 50.00)";
      }

      if (stepNum === 3) {
        const method = document.querySelector('input[name="pay-method"]:checked').value;
        document.querySelectorAll(".pm-option").forEach((o) => {
          o.classList.toggle("active", o.querySelector("input").value === method);
        });
        const box = document.getElementById("payment-detail-box");
        const totalEst = formatMoney(getSubtotal() + getDeliveryCost());

        if (method === "Mercado Pago") {
          box.innerHTML = `
            <strong>Pago con Mercado Pago</strong>
            <p style="margin-top:6px;">Monto total a pagar: <strong>${totalEst}</strong>.</p>
            <p style="margin-top:4px;">Al confirmar, se registrará tu orden y se abrirá el enlace oficial de Mercado Pago para ingresar el monto total.</p>
            <a href="${LINK_MERCADO_PAGO}" target="_blank" rel="noopener noreferrer" class="mp-direct-link">
              Abrir link de Mercado Pago (${LINK_MERCADO_PAGO}) →
            </a>
          `;
        } else if (method === "Yape" || method === "Plin") {
          box.innerHTML = `<strong>Pago con ${method}</strong><div class="qr-fake"></div><p style="text-align:center;">Escanea o consulta al WhatsApp para confirmar tu abono de ${totalEst}.</p>`;
        } else if (method === "Tarjeta") {
          box.innerHTML = `<strong>Tarjeta</strong><div class="form-group" style="margin-top:8px;margin-bottom:0;"><input type="text" placeholder="4532 •••• •••• 0000" /></div>`;
        } else if (method === "Efectivo") {
          box.innerHTML = `<strong>Efectivo</strong><p style="margin-top:6px;">Se registra como pago en efectivo al recoger en tienda o recibir tu delivery (${totalEst}).</p>`;
        } else {
          box.innerHTML = `<strong>Transferencia bancaria</strong><p style="margin-top:6px;">Total a transferir: <strong>${totalEst}</strong>. Coordina tu comprobante con el local.</p>`;
        }
      }

      if (stepNum === 4) {
        const cname = document.getElementById("customer-name").value.trim();
        const cphone = document.getElementById("customer-phone").value.trim();
        const cemail = document.getElementById("customer-email").value.trim();
        const dtype = document.querySelector('input[name="delivery-type"]:checked').value;
        const addr = document.getElementById("delivery-address").value.trim();
        const pm = document.querySelector('input[name="pay-method"]:checked').value;
        const sub = getSubtotal();
        const ship = getDeliveryCost();

        document.getElementById("order-result-box").style.display = "none";
        document.getElementById("step-4-actions").style.display = "flex";
        document.getElementById("order-summary-box").innerHTML = `
          <p><strong>Cliente:</strong> ${cname} (${cphone})</p>
          <p><strong>Correo:</strong> ${cemail}</p>
          <p><strong>Entrega:</strong> ${dtype === "recojo" ? "Recojo en tienda (S/ 0.00)" : "Delivery — " + addr}</p>
          <p><strong>Subtotal:</strong> ${formatMoney(sub)} · <strong>Envío:</strong> ${formatMoney(ship)}</p>
          <p><strong>Método de pago:</strong> ${pm}</p>
          <p><strong>Total a pagar:</strong> ${formatMoney(sub + ship)}</p>
        `;
      }
    }

    document.getElementById("open-checkout-btn")?.addEventListener("click", () => {
      document.getElementById("cart-drawer-backdrop").classList.remove("open");
      if (currentClient) {
        document.getElementById("customer-name").value = currentClient.name || "";
        document.getElementById("customer-phone").value = currentClient.phone || "";
        document.getElementById("customer-email").value = currentClient.email || "";
      }
      goToStep(1);
      document.getElementById("checkout-modal-backdrop").classList.add("open");
    });

    document.getElementById("checkout-close")?.addEventListener("click", () => {
      document.getElementById("checkout-modal-backdrop").classList.remove("open");
    });

    document.getElementById("to-step-2")?.addEventListener("click", () => {
      const n = document.getElementById("customer-name").value.trim();
      const p = document.getElementById("customer-phone").value.replace(/\D/g, "");
      const em = document.getElementById("customer-email").value.trim();

      document.getElementById("name-error").textContent = n.length < 3 ? "Ingresa tu nombre completo." : "";
      document.getElementById("phone-error").textContent = p.length < 9 ? "Ingresa al menos 9 dígitos." : "";
      document.getElementById("email-error").textContent = em.indexOf("@") === -1 ? "Ingresa un correo válido." : "";

      if (n.length >= 3 && p.length >= 9 && em.indexOf("@") !== -1) goToStep(2);
    });

    document.querySelectorAll('input[name="delivery-type"]').forEach((r) => {
      r.addEventListener("change", () => {
        document.getElementById("delivery-address-group").style.display =
          r.value === "delivery" ? "block" : "none";
      });
    });

    document.getElementById("back-to-1")?.addEventListener("click", () => goToStep(1));
    document.getElementById("to-step-3")?.addEventListener("click", () => {
      const t = document.querySelector('input[name="delivery-type"]:checked').value;
      const a = document.getElementById("delivery-address").value.trim();
      if (t === "delivery" && a.length < 5) {
        document.getElementById("address-error").textContent = "Ingresa la dirección de entrega en Huancayo.";
        return;
      }
      document.getElementById("address-error").textContent = "";
      goToStep(3);
    });

    document.querySelectorAll('input[name="pay-method"]').forEach((r) => r.addEventListener("change", () => goToStep(3)));
    document.getElementById("back-to-2")?.addEventListener("click", () => goToStep(2));
    document.getElementById("to-step-4")?.addEventListener("click", () => goToStep(4));
    document.getElementById("back-to-3")?.addEventListener("click", () => goToStep(3));

    document.getElementById("btn-pagar-simulado")?.addEventListener("click", () => {
      const code = "LALOS-" + Math.floor(100000 + Math.random() * 900000);
      const cname = document.getElementById("customer-name").value.trim();
      const cphone = document.getElementById("customer-phone").value.trim();
      const cemail = document.getElementById("customer-email").value.trim();
      const dtype = document.querySelector('input[name="delivery-type"]:checked').value;
      const addr = document.getElementById("delivery-address").value.trim();
      const pm = document.querySelector('input[name="pay-method"]:checked').value;
      const totalPaid = getSubtotal() + getDeliveryCost();
      const esMercadoPago = pm === "Mercado Pago";

      orders.unshift({
        code,
        date: new Date().toLocaleString("es-PE"),
        customerName: cname,
        customerPhone: cphone,
        customerEmail: cemail,
        deliveryLabel: dtype === "recojo" ? "Recojo en tienda (S/ 0.00)" : "Delivery — " + addr,
        payMethod: pm,
        total: totalPaid,
        status: esMercadoPago ? "PENDIENTE_MP" : "EXITOSO"
      });
      writeJSON(KEYS.orders, orders);

      document.getElementById("order-result-box").style.display = "block";
      document.getElementById("order-result-box").innerHTML = esMercadoPago
        ? `
          <strong>¡Pedido registrado para Mercado Pago!</strong><br />
          Código de orden: <strong>${code}</strong> · Total a ingresar: <strong>${formatMoney(totalPaid)}</strong><br />
          <a href="${LINK_MERCADO_PAGO}" target="_blank" rel="noopener noreferrer" class="mp-direct-link">
            Ir a Mercado Pago ahora →
          </a>
        `
        : `
          <strong>¡Pedido confirmado!</strong><br />
          Código de orden: <strong>${code}</strong><br />
          <span>El pedido quedó registrado en el panel Admin.</span>
        `;
      document.getElementById("step-4-actions").style.display = "none";

      if (esMercadoPago) {
        abrirMercadoPagoConMonto(totalPaid);
      }

      cart = [];
      writeJSON(KEYS.cart, cart);
      updateCartUI();
      showToast("Pedido registrado: " + code);
    });

    // Cerrar modales o drawer al hacer clic fuera o presionar Escape
    ["auth-modal-backdrop", "qty-modal-backdrop", "checkout-modal-backdrop", "cart-drawer-backdrop"].forEach(
      (id) => {
        const el = document.getElementById(id);
        el?.addEventListener("click", (e) => {
          if (e.target === el) el.classList.remove("open");
        });
      }
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open, .cart-drawer-backdrop.open").forEach((m) =>
          m.classList.remove("open")
        );
        document.getElementById("categories-menu")?.classList.remove("open");
      }
    });

    // ===== PANEL DE ADMINISTRADOR =====
    function renderAdminPanel() {
      const loginCard = document.getElementById("admin-login-card");
      const dashboard = document.getElementById("admin-dashboard");
      const logoutBtn = document.getElementById("admin-logout-btn");
      if (!loginCard || !dashboard) return;

      if (!isAdminLoggedIn) {
        loginCard.style.display = "block";
        dashboard.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "none";
        return;
      }

      loginCard.style.display = "none";
      dashboard.style.display = "block";
      if (logoutBtn) logoutBtn.style.display = "inline-block";

      const successful = orders.filter((o) => o.status === "EXITOSO" || o.status === "PENDIENTE_MP");
      const totalCollected = successful.reduce((sum, o) => sum + Number(o.total || 0), 0);

      document.getElementById("admin-stats-grid").innerHTML = `
        <div class="stat-card"><span>Pedidos Registrados</span><strong>${orders.length}</strong></div>
        <div class="stat-card"><span>Clientes Registrados</span><strong>${clients.length}</strong></div>
        <div class="stat-card"><span>Monto Acumulado</span><strong>${formatMoney(totalCollected)}</strong></div>
      `;

      const q = (document.getElementById("admin-search-orders")?.value || "").trim().toLowerCase();
      const st = document.getElementById("admin-status-filter")?.value || "todos";
      const tbody = document.getElementById("admin-orders-tbody");

      const filtered = orders.filter((o) => {
        if (st !== "todos" && o.status !== st) return false;
        if (q) {
          const hay =
            String(o.code).toLowerCase().includes(q) ||
            String(o.customerName).toLowerCase().includes(q) ||
            String(o.customerEmail).toLowerCase().includes(q);
          if (!hay) return false;
        }
        return true;
      });

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted);">Aún no hay compras registradas.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map((o) => {
          const badgeHTML =
            o.status === "PENDIENTE_MP"
              ? `<span class="status-badge-mp">↗ Mercado Pago</span>`
              : `<span class="status-badge-ok">✓ Pago Exitoso</span>`;
          return `
            <tr>
              <td><strong>${o.code}</strong></td>
              <td>${o.date}</td>
              <td>${o.customerName}<br/><small style="color:var(--muted);">${o.customerEmail} · ${o.customerPhone}</small></td>
              <td>${o.deliveryLabel}</td>
              <td>${o.payMethod}</td>
              <td><strong>${formatMoney(o.total)}</strong></td>
              <td>${badgeHTML}</td>
            </tr>
          `;
        })
        .join("");
    }

    document.getElementById("admin-login-btn")?.addEventListener("click", () => {
      const em = (document.getElementById("admin-email-input")?.value || "").trim().toLowerCase();
      const pw = document.getElementById("admin-pass-input")?.value || "";
      const err = document.getElementById("admin-login-error");
      if (em === "admin@lalospanaderia.pe" && pw === "admin123") {
        isAdminLoggedIn = true;
        if (err) err.textContent = "";
        renderAdminPanel();
        showToast("Acceso Admin concedido");
      } else if (err) {
        err.textContent = "Credenciales incorrectas. Usa admin@lalospanaderia.pe / admin123";
      }
    });

    document.getElementById("admin-logout-btn")?.addEventListener("click", () => {
      isAdminLoggedIn = false;
      renderAdminPanel();
    });

    document.getElementById("admin-search-orders")?.addEventListener("input", renderAdminPanel);
    document.getElementById("admin-status-filter")?.addEventListener("change", renderAdminPanel);

    // ===== BUSCADOR =====
    document.getElementById("search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = document.getElementById("search-input").value;
      switchView(document.getElementById("search-category").value, null);
    });

    document.getElementById("search-input")?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      document.getElementById("clear-search-btn").style.display = searchQuery ? "inline-flex" : "none";
      if (currentView === "catering") renderCatering();
      else renderPanaderia();
    });

    document.getElementById("clear-search-btn")?.addEventListener("click", () => {
      searchQuery = "";
      document.getElementById("search-input").value = "";
      document.getElementById("clear-search-btn").style.display = "none";
      renderPanaderia();
      renderCatering();
    });

    // Render inicial
    document.getElementById("fav-count").textContent = String(favorites.length);
    updateAccountUI();
    renderPanaderia();
    renderCatering();
    updateCartUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();

// ==================================================
// INTEGRACIÓN DE PAGO - MERCADO PAGO
// ==================================================
const LINK_MERCADO_PAGO = "https://link.mercadopago.com.pe/lalospanaderia";

function abrirMercadoPagoConMonto(totalMonto) {
  const montoFormateado = Number(totalMonto || 0).toFixed(2);
  window.open(LINK_MERCADO_PAGO, "_blank", "noopener,noreferrer");
  return montoFormateado;
}
