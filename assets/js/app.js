/* ==========================================================================
   THE GALLERY CAFE — STATIC FRONTEND STORE, INTERACTIVITY & CONCIERGE
   ========================================================================== */

(function () {
  const KEYS = {
    CART: 'tgc_cart_items',
    FAVS: 'tgc_favorites',
    RECENT: 'tgc_recent',
    USER: 'tgc_demo_user',
    ORDERS: 'tgc_demo_orders',
    PARKING: 'tgc_demo_parking',
    USERS: 'tgc_demo_users',
    CUSTOM_MENU: 'tgc_demo_custom_menu',
    LANG: 'tgc_lang'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  // 1. Toast Notification System
  window.showToast = function (message, type = 'gold') {
    let container = document.getElementById('tgc-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'tgc-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = {
      gold: '<i class="fa-solid fa-sparkles text-[#D4AF37]"></i>',
      success: '<i class="fa-solid fa-circle-check text-[#00D26A]"></i>',
      error: '<i class="fa-solid fa-circle-exclamation text-[#FF4D4D]"></i>'
    };
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `${icons[type] || icons.gold}<span class="text-sm font-medium">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(30px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  // 2. Unified Frontend Store (Cart, Favorites, Recently Viewed, Demo Data)
  window.TGCStore = {
    getAllMenuItems: () => {
      const base = window.TGC_MENU || [];
      const custom = readJSON(KEYS.CUSTOM_MENU, []);
      return [...custom, ...base];
    },
    addCustomMenuItem: (item) => {
      const custom = readJSON(KEYS.CUSTOM_MENU, []);
      custom.unshift(item);
      writeJSON(KEYS.CUSTOM_MENU, custom);
      return custom;
    },

    // Cart
    getCart: () => readJSON(KEYS.CART, []),
    saveCart: (items) => {
      writeJSON(KEYS.CART, items);
      window.TGCStore.syncCartBadges();
      window.dispatchEvent(new CustomEvent('tgc:cart-updated'));
    },
    addToCart: (item, qty = 1) => {
      if (!item || !item.id) return;
      const cart = window.TGCStore.getCart();
      const existing = cart.find((c) => c.id === item.id);
      if (existing) {
        existing.qty = Math.min(20, (existing.qty || 1) + qty);
      } else {
        cart.push({
          id: item.id,
          name: item.name,
          price: Number(item.price) || 0,
          image: item.image,
          category: item.category || 'Signature',
          qty: Math.max(1, qty)
        });
      }
      window.TGCStore.saveCart(cart);
      window.showToast(`${item.name} added to your cart`, 'success');
    },
    updateCartQty: (id, qty) => {
      const cart = window.TGCStore.getCart().map((c) =>
        c.id === id ? { ...c, qty: Math.max(1, Math.min(20, parseInt(qty, 10) || 1)) } : c
      );
      window.TGCStore.saveCart(cart);
    },
    removeFromCart: (id) => {
      const cart = window.TGCStore.getCart().filter((c) => c.id !== id);
      window.TGCStore.saveCart(cart);
    },
    clearCart: () => window.TGCStore.saveCart([]),
    getCartCount: () => window.TGCStore.getCart().reduce((sum, item) => sum + (item.qty || 1), 0),
    syncCartBadges: () => {
      const count = window.TGCStore.getCartCount();
      document.querySelectorAll('[data-cart-badge]').forEach((el) => {
        el.textContent = count;
        el.classList.toggle('hidden', count <= 0);
      });
    },

    // Favorites
    getFavorites: () => readJSON(KEYS.FAVS, []),
    toggleFavorite: (id, name) => {
      const favs = window.TGCStore.getFavorites();
      const idx = favs.indexOf(id);
      if (idx > -1) {
        favs.splice(idx, 1);
        window.showToast(`Removed ${name || 'dish'} from Favorites`, 'gold');
      } else {
        favs.push(id);
        window.showToast(`Saved ${name || 'dish'} to Favorites`, 'success');
      }
      writeJSON(KEYS.FAVS, favs);
      window.dispatchEvent(new CustomEvent('tgc:favorites-updated'));
      return idx === -1;
    },

    // Recently Viewed
    getRecentlyViewed: () => readJSON(KEYS.RECENT, []),
    addRecentlyViewed: (id) => {
      let list = readJSON(KEYS.RECENT, []);
      list = [id, ...list.filter((x) => x !== id)].slice(0, 6);
      writeJSON(KEYS.RECENT, list);
    },

    // Demo User Session (no passwords or sensitive info stored)
    getDemoUser: () => readJSON(KEYS.USER, null),
    setDemoUser: (username, role = 'Customer') => {
      const safeUser = {
        username: String(username || 'Demo Guest').trim().slice(0, 40),
        role: ['Admin', 'Staff', 'Customer'].includes(role) ? role : 'Customer',
        demo: true
      };
      writeJSON(KEYS.USER, safeUser);
      window.dispatchEvent(new CustomEvent('tgc:user-updated'));
      return safeUser;
    },
    logoutDemoUser: () => {
      localStorage.removeItem(KEYS.USER);
      window.dispatchEvent(new CustomEvent('tgc:user-updated'));
    },

    // Demo Orders & Reservations
    getOrders: () => {
      const stored = readJSON(KEYS.ORDERS, null);
      if (stored && Array.isArray(stored)) return stored;
      const seed = (window.TGC_DEMO_SEED && window.TGC_DEMO_SEED.orders) ? [...window.TGC_DEMO_SEED.orders] : [];
      writeJSON(KEYS.ORDERS, seed);
      return seed;
    },
    saveOrders: (orders) => writeJSON(KEYS.ORDERS, orders),
    addOrder: (order) => {
      const orders = window.TGCStore.getOrders();
      const nextId = orders.reduce((max, o) => Math.max(max, Number(o.id) || 1000), 1040) + 1;
      const newOrder = { id: nextId, status: 'pending', ...order };
      orders.unshift(newOrder);
      writeJSON(KEYS.ORDERS, orders);
      return newOrder;
    },

    // Demo Parking Slots
    getParkingSlots: () => {
      const stored = readJSON(KEYS.PARKING, null);
      if (stored && Array.isArray(stored)) return stored;
      const seed = (window.TGC_DEMO_SEED && window.TGC_DEMO_SEED.parkingSlots) ? [...window.TGC_DEMO_SEED.parkingSlots] : [];
      writeJSON(KEYS.PARKING, seed);
      return seed;
    },
    bookParkingSlot: (slotNumber, username) => {
      const slots = window.TGCStore.getParkingSlots();
      if (slots.some((s) => Number(s.slot) === Number(slotNumber))) {
        return { ok: false, message: `Bay P-${slotNumber} is already reserved.` };
      }
      slots.push({ slot: Number(slotNumber), username: username || 'Demo Guest', note: 'Demo Booking' });
      writeJSON(KEYS.PARKING, slots);
      window.TGCStore.addOrder({
        username: username || 'Demo Guest',
        food: `VIP Parking Bay P-${slotNumber}`,
        quantity: 1,
        table_number: null,
        delivery_estimated_time: null,
        parking_slot: Number(slotNumber),
        status: 'pending',
        total: 0
      });
      return { ok: true, message: `Bay P-${slotNumber} reserved (Demo Mode).` };
    },

    // Demo Users (Admin User Management)
    getDemoUsers: () => {
      const stored = readJSON(KEYS.USERS, null);
      if (stored && Array.isArray(stored)) return stored;
      const seed = (window.TGC_DEMO_SEED && window.TGC_DEMO_SEED.users) ? [...window.TGC_DEMO_SEED.users] : [];
      writeJSON(KEYS.USERS, seed);
      return seed;
    },
    saveDemoUsers: (users) => writeJSON(KEYS.USERS, users),

    // Reset all demo data
    resetDemoData: () => {
      Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
      window.TGCStore.syncCartBadges();
    }
  };

  // 3. Init Common UI Behaviours
  window.TGCInitUI = function () {
    window.TGCStore.syncCartBadges();

    const nav = document.getElementById('main-navbar');
    if (nav && !nav.dataset.boundScroll) {
      nav.dataset.boundScroll = '1';
      const onScroll = () => {
        if (window.scrollY > 30) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawer = document.getElementById('close-mobile-drawer');
    if (menuBtn && mobileDrawer && !menuBtn.dataset.bound) {
      menuBtn.dataset.bound = '1';
      menuBtn.addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
      if (closeDrawer) closeDrawer.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      mobileDrawer.querySelectorAll('a').forEach((a) =>
        a.addEventListener('click', () => mobileDrawer.classList.add('hidden'))
      );
    }

    const langSelect = document.getElementById('tgc-lang-select');
    if (langSelect && !langSelect.dataset.bound) {
      langSelect.dataset.bound = '1';
      langSelect.value = localStorage.getItem(KEYS.LANG) || 'en';
      langSelect.addEventListener('change', (e) => {
        localStorage.setItem(KEYS.LANG, e.target.value);
        const labels = { en: 'English (Global)', si: 'සිංහල (Sri Lanka)', ta: 'தமிழ் (Sri Lanka)' };
        window.showToast(`Language preference: ${labels[e.target.value] || 'English'}`, 'gold');
      });
    }
  };

  // 4. Animated Counters
  document.querySelectorAll('[data-counter]').forEach((el) => {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 50));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current.toLocaleString() + suffix;
          }, 24);
          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
  });

  // 5. AOS & GSAP Initialization
  if (window.AOS) {
    window.AOS.init({ duration: 750, once: true, offset: 60, easing: 'ease-out-cubic' });
  }

  if (window.gsap && document.querySelector('.hero-stagger')) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from('.hero-stagger', {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    });
  }

  // 6. QR Menu Modal & AI Concierge Modal (GitHub Pages HTML paths)
  window.openQRModal = function () {
    let modal = document.getElementById('tgc-qr-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'tgc-qr-modal';
      modal.className = 'fixed inset-0 z-[9990] flex items-center justify-center bg-black/80 backdrop-blur-md p-4';
      const menuUrl = encodeURIComponent(window.location.href.replace(/[^/]*$/, 'menu.html'));
      modal.innerHTML = `
        <div class="glass-card rounded-3xl p-7 max-w-sm w-full text-center relative border border-[#D4AF37]/40">
          <button onclick="document.getElementById('tgc-qr-modal').remove()" aria-label="Close QR Modal" class="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"><i class="fa-solid fa-xmark"></i></button>
          <span class="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Contactless Table Menu</span>
          <h3 class="font-display text-2xl font-bold mt-2 mb-4">Scan QR Menu</h3>
          <div class="bg-white p-4 rounded-2xl inline-block mb-4 shadow-xl">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${menuUrl}" alt="QR Menu" class="w-44 h-44" />
          </div>
          <p class="text-sm text-[#B6BEC9] mb-4">Scan with your smartphone camera at any table for instant digital ordering.</p>
          <a href="menu.html" class="btn-gold px-6 py-2.5 rounded-full inline-flex items-center gap-2 text-sm">Open Digital Menu <i class="fa-solid fa-arrow-right"></i></a>
        </div>`;
      document.body.appendChild(modal);
    }
  };

  window.openAIConcierge = function () {
    let modal = document.getElementById('tgc-ai-modal');
    if (modal) { modal.classList.remove('hidden'); return; }
    modal = document.createElement('div');
    modal.id = 'tgc-ai-modal';
    modal.className = 'fixed inset-0 z-[9990] flex items-center justify-center bg-black/80 backdrop-blur-md p-4';
    modal.innerHTML = `
      <div class="glass-card rounded-3xl p-6 max-w-lg w-full relative border border-[#D4AF37]/40">
        <button onclick="document.getElementById('tgc-ai-modal').classList.add('hidden')" aria-label="Close AI Concierge" class="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"><i class="fa-solid fa-xmark"></i></button>
        <div class="flex items-center gap-3 mb-4">
          <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#FF7A00] flex items-center justify-center text-[#0B0F19] text-lg"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
          <div>
            <h3 class="font-display text-xl font-bold">AI Culinary Concierge</h3>
            <p class="text-xs text-[#B6BEC9]">Personalized dish &amp; pairing recommendations</p>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          <button onclick="recommendMood('spicy')" class="btn-glass py-2 px-3 rounded-xl text-xs">Spicy &amp; Bold</button>
          <button onclick="recommendMood('luxury')" class="btn-glass py-2 px-3 rounded-xl text-xs">Luxury Seafood</button>
          <button onclick="recommendMood('comfort')" class="btn-glass py-2 px-3 rounded-xl text-xs">Comfort Grill</button>
          <button onclick="recommendMood('sweet')" class="btn-glass py-2 px-3 rounded-xl text-xs">Sweet &amp; Coffee</button>
        </div>
        <div id="ai-rec-output" class="space-y-3 max-h-72 overflow-y-auto pr-1 text-sm text-[#B6BEC9]">
          <p class="text-center py-6">Select your mood above to discover chef-curated pairings.</p>
        </div>
      </div>`;
    document.body.appendChild(modal);
    window.recommendMood('luxury');
  };

  window.recommendMood = function (mood) {
    const out = document.getElementById('ai-rec-output');
    if (!out) return;
    const menu = window.TGCStore.getAllMenuItems();
    const map = {
      spicy: ['Sri Lankan', 'Indian', 'Chinese'],
      luxury: ['Seafood', 'Japanese', 'Pasta'],
      comfort: ['Burgers', 'Pizza', 'BBQ & Grill'],
      sweet: ['Desserts', 'Beverages']
    };
    const cats = map[mood] || ['Sri Lankan'];
    const picks = menu.filter((m) => cats.includes(m.category)).slice(0, 3);
    out.innerHTML = picks.map((p) => `
      <a href="food-details.html?id=${encodeURIComponent(p.id)}" class="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition">
        <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded-xl object-cover" />
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-semibold text-white truncate">${p.name}</h4>
            <span class="text-[#D4AF37] font-semibold text-xs whitespace-nowrap">LKR ${Number(p.price).toLocaleString()}</span>
          </div>
          <p class="text-xs text-[#B6BEC9] line-clamp-2 mt-0.5">${p.description}</p>
        </div>
      </a>`).join('');
  };

  // 7. Register PWA Service Worker (relative path for GitHub Pages subdirectory compatibility)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  document.addEventListener('DOMContentLoaded', window.TGCInitUI);
})();
