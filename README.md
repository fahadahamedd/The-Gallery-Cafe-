# The Gallery Cafe — Static Frontend (GitHub Pages Edition)

A modern, responsive, dark-luxury frontend-only transformation of **The Gallery Cafe** (`gallery_cafe_01`), prepared for free public hosting on **GitHub Pages**.

> **Note:** The original PHP/MySQL application in the parent directory remains untouched. This `github-pages-site/` directory contains zero PHP code, zero database credentials, and zero `.sql` dumps.

preview - https://fahadahamedd.github.io/The-Gallery-Cafe-/index.html
---

## Page Mapping (PHP &rarr; Static HTML)

| Original PHP / Source | Static HTML Equivalent | Purpose |
|---|---|---|
| `index.html` | `index.html` | Luxury homepage with hero, stats, categories, trending menu, carousel, specials, quick reservation, reviews, gallery &amp; map |
| `menu.php` | `menu.html` | Full interactive signature menu with search, category, price, sort &amp; favorites filters |
| `food-details.php` | `food-details.html` | Dish details, gallery thumbnails, nutrition/prep pills, ingredients, quantity &amp; pairings |
| `cart.php` | `cart.html` | Interactive shopping cart backed by `localStorage` |
| `checkout.php` | `checkout.html` | Demo checkout summary &amp; local order confirmation |
| `thankyou.php` | `thankyou.html` | Order confirmation page |
| `reservation.php` | `reservation.html` | Table reservation demonstration with dining zone selection |
| `booking.php` | `parking.html` | Interactive 10-bay VIP parking slot reservation (Demo Mode) |
| `preorder.php` | `preorder.html` | Express meal pre-order demonstration |
| `gallery.php` | `gallery.html` | 52+ photo masonry gallery with category filters &amp; lightbox |
| `offers.php` | `offers.html` | Live event countdown &amp; promotional codes |
| `about.php` | `about.html` | Brand heritage, vision/mission, culinary team &amp; timeline |
| `contact.php` | `contact.html` | Contact demo form, Colombo location, map &amp; FAQ accordion |
| `Signup.php` | `account.html` | Demo role switcher (Customer / Staff / Admin) &amp; profile demo |
| `login.php` | `login.html` | Email demo sign-in |
| `cview.php` | `my-orders.html` | Customer order &amp; reservation history (Demo Mode + Print Receipt) |
| `admin.php` | `admin.html` | Admin Command Center (Demo Mode) with KPIs, Chart.js &amp; Add Dish Studio |
| `staff.php` | `staff.html` | Staff Command Portal (Demo Mode) |
| `view.php` | `orders.html` | Orders &amp; Table Management (Demo Mode) |
| `users.php` | `users.html` | User Management (Demo Mode) |

---

## Features Requiring a Real Backend

Because GitHub Pages only serves static files (HTML, CSS, JavaScript), the following features run in **DEMO MODE** using sample data and `localStorage`, and require a real backend (e.g., PHP/MySQL, Node.js, or Supabase) for production:

1. **Real Authentication &amp; Sessions:** Secure password hashing (`password_hash`/`password_verify`), JWT/PHP session cookies, and role-based access control on `account.html`, `login.html`, `admin.html`, `staff.html`, `users.html`, and `orders.html`.
2. **Persistent Database Storage:** Saving and querying live menu items, orders, table assignments, parking bays, and user accounts across devices (`the_gallery_cafe` MySQL database).
3. **Payment Processing:** Integrating a real payment gateway (e.g., PayHere, Stripe) in `checkout.html`.
4. **Email &amp; SMS Notifications:** Sending real confirmation emails or SMS alerts for reservations, pre-orders, and contact form submissions (`contact.html`, `reservation.html`).
5. **Server-Side File Uploads:** Uploading and storing dish photography on the server (replacing the URL/localStorage demo in `admin.html`).

---

## How to Deploy to GitHub Pages

1. **Create a GitHub Repository** (or use an existing one).
2. **Upload the contents of `github-pages-site/`** to the root of your repository (or to a `/docs` folder):
   - Ensure `index.html`, `.nojekyll`, `manifest.json`, `sw.js`, `assets/`, and all `.html` files are at the chosen publishing root.
3. **Enable GitHub Pages:**
   - Go to **Repository &rarr; Settings &rarr; Pages**.
   - Under **Build and deployment &rarr; Source**, select **Deploy from a branch**.
   - Choose your branch (e.g., `main`) and folder (`/ (root)` or `/docs`), then click **Save**.
4. **Access Your Live Site:**
   - Within 1–2 minutes, your site will be live at `https://<username>.github.io/<repository-name>/`.
   - All navigation, asset paths, and PWA service worker (`./sw.js`) use relative paths and work automatically under repository subdirectories.
