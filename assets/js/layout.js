/* ==========================================================================
   THE GALLERY CAFE — SHARED STATIC HEADER, MOBILE DRAWER & FOOTER
   Replaces PHP includes/header.php and includes/footer.php for GitHub Pages.
   ========================================================================== */

(function () {
  function getCurrentPage() {
    const file = window.location.pathname.split('/').pop();
    return file && file.length ? file : 'index.html';
  }

  function navLink(href, label, current) {
    const active = current === href;
    return `<a href="${href}" class="${active ? 'text-[#D4AF37] font-semibold' : 'hover:text-[#D4AF37]'} transition">${label}</a>`;
  }

  function renderHeader() {
    const mount = document.getElementById('tgc-header');
    if (!mount) return;
    const current = getCurrentPage();
    const user = window.TGCStore ? window.TGCStore.getDemoUser() : null;

    let accountHtml = `<a href="account.html" class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-gold text-xs">Sign In</a>`;
    if (user) {
      const dash = user.role === 'Admin' ? 'admin.html' : (user.role === 'Staff' ? 'staff.html' : 'my-orders.html');
      accountHtml = `
        <a href="${dash}" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full btn-glass text-xs font-medium" title="Demo Profile (${user.role})">
          <i class="fa-solid fa-crown text-[#D4AF37]"></i>
          <span class="max-w-[110px] truncate">${user.username}</span>
        </a>`;
    }

    mount.innerHTML = `
      <header id="main-navbar" class="glass-nav fixed top-0 inset-x-0 z-50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#FF7A00] flex items-center justify-center text-[#0B0F19] font-display font-bold text-xl shadow-lg group-hover:scale-105 transition">G</div>
            <div>
              <span class="font-display text-lg sm:text-xl font-bold tracking-wide text-white block leading-none">The Gallery Cafe</span>
              <span class="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]">Colombo · Est. 2014</span>
            </div>
          </a>

          <nav aria-label="Main Navigation" class="hidden lg:flex items-center gap-6 text-sm font-medium text-[#B6BEC9]">
            ${navLink('index.html', 'Home', current)}
            ${navLink('menu.html', 'Menu', current)}
            ${navLink('reservation.html', 'Reservations', current)}
            ${navLink('gallery.html', 'Gallery', current)}
            ${navLink('offers.html', 'Offers &amp; Events', current)}
            ${navLink('about.html', 'About', current)}
            ${navLink('contact.html', 'Contact', current)}
          </nav>

          <div class="flex items-center gap-2.5">
            <button onclick="openAIConcierge()" title="AI Dish Concierge" aria-label="AI Dish Concierge" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-xs text-[#D4AF37] transition">
              <i class="fa-solid fa-wand-magic-sparkles"></i><span class="hidden xl:inline">AI Chef</span>
            </button>
            <button onclick="openQRModal()" title="QR Menu" aria-label="QR Menu" class="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 transition">
              <i class="fa-solid fa-qrcode"></i>
            </button>
            <select id="tgc-lang-select" aria-label="Language" class="hidden md:block bg-white/5 border border-white/10 text-xs text-[#B6BEC9] rounded-full px-2.5 py-1.5 focus:outline-none">
              <option value="en">EN</option>
              <option value="si">SI</option>
              <option value="ta">TA</option>
            </select>

            <a href="cart.html" class="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-white transition" title="Your Cart" aria-label="Shopping Cart">
              <i class="fa-solid fa-bag-shopping"></i>
              <span data-cart-badge class="hidden absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF7A00] text-[10px] font-bold flex items-center justify-center text-white">0</span>
            </a>

            ${accountHtml}

            <button id="mobile-menu-btn" aria-label="Open Navigation Menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Drawer -->
      <div id="mobile-drawer" class="hidden fixed inset-0 z-[9995] bg-[#0B0F19]/95 backdrop-blur-xl p-6 flex flex-col justify-between overflow-y-auto">
        <div>
          <div class="flex items-center justify-between mb-8">
            <span class="font-display text-2xl font-bold text-gold-gradient">The Gallery Cafe</span>
            <button id="close-mobile-drawer" aria-label="Close Menu" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-lg">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div class="flex flex-col gap-3.5 text-base font-medium">
            <a href="index.html" class="py-2 border-b border-white/10 ${current === 'index.html' ? 'text-[#D4AF37]' : ''}">Home</a>
            <a href="menu.html" class="py-2 border-b border-white/10 ${current === 'menu.html' ? 'text-[#D4AF37]' : ''}">Signature Menu</a>
            <a href="preorder.html" class="py-2 border-b border-white/10 ${current === 'preorder.html' ? 'text-[#D4AF37]' : ''}">Express Pre-Order</a>
            <a href="reservation.html" class="py-2 border-b border-white/10 ${current === 'reservation.html' ? 'text-[#D4AF37]' : ''}">Table Reservation</a>
            <a href="parking.html" class="py-2 border-b border-white/10 ${current === 'parking.html' ? 'text-[#D4AF37]' : ''}">VIP Parking Booking</a>
            <a href="gallery.html" class="py-2 border-b border-white/10 ${current === 'gallery.html' ? 'text-[#D4AF37]' : ''}">Food Gallery (52+)</a>
            <a href="offers.html" class="py-2 border-b border-white/10 ${current === 'offers.html' ? 'text-[#D4AF37]' : ''}">Offers &amp; Events</a>
            <a href="about.html" class="py-2 border-b border-white/10 ${current === 'about.html' ? 'text-[#D4AF37]' : ''}">About Us</a>
            <a href="contact.html" class="py-2 border-b border-white/10 ${current === 'contact.html' ? 'text-[#D4AF37]' : ''}">Contact</a>
            <a href="my-orders.html" class="py-2 border-b border-white/10 ${current === 'my-orders.html' ? 'text-[#D4AF37]' : ''}">My Orders</a>
            <a href="account.html" class="py-2 text-[#D4AF37]">Account / Demo Access</a>
          </div>
        </div>
        <a href="reservation.html" class="btn-gold w-full py-3.5 rounded-full text-center text-sm mt-6">Reserve a Table</a>
      </div>
      ${current === 'index.html' ? '' : '<div class="h-20"></div>'}
    `;
    if (window.TGCInitUI) window.TGCInitUI();
  }

  function renderFooter() {
    const mount = document.getElementById('tgc-footer');
    if (!mount) return;
    const current = getCurrentPage();

    mount.innerHTML = `
      <!-- Floating Reservation CTA (Desktop) -->
      <a href="reservation.html" class="hidden lg:flex fixed bottom-7 right-7 z-40 items-center gap-2.5 px-5 py-3.5 rounded-full btn-gold pulse-gold shadow-2xl text-sm">
        <i class="fa-solid fa-calendar-check"></i>
        <span>Reserve Table</span>
      </a>

      <!-- Sticky Mobile Bottom Navigation -->
      <nav aria-label="Mobile Quick Navigation" class="lg:hidden mobile-bottom-nav fixed bottom-0 inset-x-0 z-50 px-4 py-2.5 flex items-center justify-around text-[11px] text-[#B6BEC9]">
        <a href="index.html" class="flex flex-col items-center gap-1 ${current === 'index.html' ? 'text-[#D4AF37]' : 'hover:text-[#D4AF37]'}">
          <i class="fa-solid fa-house text-base"></i><span>Home</span>
        </a>
        <a href="menu.html" class="flex flex-col items-center gap-1 ${current === 'menu.html' ? 'text-[#D4AF37]' : 'hover:text-[#D4AF37]'}">
          <i class="fa-solid fa-utensils text-base"></i><span>Menu</span>
        </a>
        <a href="reservation.html" class="flex flex-col items-center gap-1 text-[#D4AF37]">
          <div class="w-10 h-10 -mt-5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#FF7A00] text-[#0B0F19] flex items-center justify-center shadow-lg">
            <i class="fa-solid fa-calendar-plus text-base"></i>
          </div>
          <span>Reserve</span>
        </a>
        <a href="gallery.html" class="flex flex-col items-center gap-1 ${current === 'gallery.html' ? 'text-[#D4AF37]' : 'hover:text-[#D4AF37]'}">
          <i class="fa-solid fa-images text-base"></i><span>Gallery</span>
        </a>
        <a href="cart.html" class="flex flex-col items-center gap-1 ${current === 'cart.html' ? 'text-[#D4AF37]' : 'hover:text-[#D4AF37]'}">
          <i class="fa-solid fa-bag-shopping text-base"></i><span>Cart</span>
        </a>
      </nav>

      <!-- Luxury Footer -->
      <footer class="bg-[#080B13] border-t border-white/10 pt-16 pb-10 mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#FF7A00] flex items-center justify-center text-[#0B0F19] font-display font-bold text-xl">G</div>
                <span class="font-display text-2xl font-bold">The Gallery Cafe</span>
              </div>
              <p class="text-sm text-[#B6BEC9] leading-relaxed mb-5">
                Where culinary artistry meets contemporary architecture in the heart of Colombo. Inspired by global fine dining &amp; artisanal coffee culture.
              </p>
              <div class="flex items-center gap-3">
                <a href="gallery.html" aria-label="Instagram Gallery" class="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B0F19] flex items-center justify-center transition"><i class="fa-brands fa-instagram"></i></a>
                <a href="offers.html" aria-label="Facebook Events" class="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B0F19] flex items-center justify-center transition"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="gallery.html" aria-label="TikTok Showcase" class="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B0F19] flex items-center justify-center transition"><i class="fa-brands fa-tiktok"></i></a>
              </div>
            </div>

            <div>
              <h4 class="font-display text-lg font-semibold text-[#D4AF37] mb-4">Explore Menu</h4>
              <ul class="space-y-2.5 text-sm text-[#B6BEC9]">
                <li><a href="menu.html" class="hover:text-white transition">Full Signature Menu</a></li>
                <li><a href="menu.html?category=Sri+Lankan" class="hover:text-white transition">Sri Lankan Cuisine</a></li>
                <li><a href="menu.html?category=Italian" class="hover:text-white transition">Italian &amp; Wood-Fired Pizza</a></li>
                <li><a href="menu.html?category=Chinese" class="hover:text-white transition">Chinese &amp; Asian Wok</a></li>
                <li><a href="menu.html?category=Beverages" class="hover:text-white transition">Reserve Coffee &amp; Mocktails</a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-display text-lg font-semibold text-[#D4AF37] mb-4">Guest Services</h4>
              <ul class="space-y-2.5 text-sm text-[#B6BEC9]">
                <li><a href="reservation.html" class="hover:text-white transition">Table Reservation</a></li>
                <li><a href="parking.html" class="hover:text-white transition">VIP Parking Slot Booking</a></li>
                <li><a href="preorder.html" class="hover:text-white transition">Express Meal Pre-Order</a></li>
                <li><a href="my-orders.html" class="hover:text-white transition">Track My Orders</a></li>
                <li><a href="account.html" class="hover:text-white transition">Member Login / Demo Access</a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-display text-lg font-semibold text-[#D4AF37] mb-4">Private Newsletter</h4>
              <p class="text-sm text-[#B6BEC9] mb-4">Receive invitations to chef's tasting nights and seasonal menu drops (demo).</p>
              <form onsubmit="event.preventDefault(); showToast('Demo: Subscribed to Gallery Cafe Private Club!', 'success'); this.reset();" class="flex gap-2">
                <input type="email" required aria-label="Newsletter email" placeholder="Your email address" class="luxury-input text-sm py-2.5" />
                <button type="submit" aria-label="Subscribe" class="btn-gold px-4 rounded-xl text-sm shrink-0"><i class="fa-solid fa-paper-plane"></i></button>
              </form>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7B8499]">
            <p>&copy; 2026 The Gallery Cafe Colombo · Static GitHub Pages Edition.</p>
            <div class="flex flex-wrap items-center gap-4">
              <a href="about.html" class="hover:text-white">Our Story</a>
              <a href="contact.html" class="hover:text-white">Location &amp; Hours</a>
              <a href="staff.html" class="hover:text-[#D4AF37]">Staff Portal (Demo)</a>
              <a href="admin.html" class="hover:text-[#D4AF37]">Admin Portal (Demo)</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
  });
  window.addEventListener('tgc:user-updated', renderHeader);
})();
