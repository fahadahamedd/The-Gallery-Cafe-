/* ==========================================================================
   THE GALLERY CAFE — CURATED 2026 MENU & 50+ GALLERY PHOTOGRAPHY DATA
   ========================================================================== */

window.TGC_MENU = [
  // SRI LANKAN
  {
    id: "sl-1", dbTable: "srilankan_meal", category: "Sri Lankan",
    name: "Signature Chicken Kottu", price: 1450, rating: 4.9, reviews: 312,
    calories: "680 kcal", prepTime: "18 mins", spice: "Medium-Hot",
    trending: true, popular: true, tag: "Chef's Signature",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85"
    ],
    ingredients: ["Artisanal Godamba Roti", "Spiced Roast Chicken", "Leeks & Carrots", "Ceylon Curry Leaves", "Farm Egg", "Roasted Chili Gravy"],
    description: "Crispy hand-chopped godamba roti wok-tossed with tender spiced chicken, caramelized onions, aromatic curry leaves, and house-roasted gravy."
  },
  {
    id: "sl-2", dbTable: "srilankan_meal", category: "Sri Lankan",
    name: "Royal Chicken Biryani", price: 1850, rating: 4.9, reviews: 428,
    calories: "760 kcal", prepTime: "22 mins", spice: "Medium",
    trending: true, popular: true, tag: "Most Ordered",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85"
    ],
    ingredients: ["Aged Basmati Rice", "Saffron Infusion", "Marinated Chicken", "Cashews & Raisins", "Mint Raita", "Malay Pickle"],
    description: "Slow-steamed saffron basmati layered with spiced chicken, golden cashews, caramelized shallots, and served with cucumber raita."
  },
  {
    id: "sl-3", dbTable: "srilankan_meal", category: "Sri Lankan",
    name: "Colombo Mixed Rice", price: 1650, rating: 4.8, reviews: 215,
    calories: "710 kcal", prepTime: "16 mins", spice: "Mild",
    trending: false, popular: true, tag: "House Favorite",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Jasmine Rice", "Prawns", "Roast Chicken", "Cuttlefish", "Chili Paste", "Sesame Oil"],
    description: "Wok-fired fragrant rice loaded with succulent prawns, glazed chicken, tender cuttlefish, and house-made chili oil."
  },
  {
    id: "sl-4", dbTable: "srilankan_meal", category: "Sri Lankan",
    name: "String Hopper Platter", price: 1350, rating: 4.8, reviews: 184,
    calories: "540 kcal", prepTime: "15 mins", spice: "Medium",
    trending: false, popular: false, tag: "Traditional",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Steamed Red & White Idiyappam", "Kiri Hodi", "Pol Sambol", "Black Pepper Chicken Curry"],
    description: "Delicate steamed string hoppers accompanied by creamy coconut kiri hodi, fiery pol sambol, and slow-simmered chicken curry."
  },
  {
    id: "sl-5", dbTable: "srilankan_meal", category: "Sri Lankan",
    name: "Heritage Rice & Curry", price: 1550, rating: 4.7, reviews: 196,
    calories: "690 kcal", prepTime: "15 mins", spice: "Medium",
    trending: false, popular: true, tag: "Authentic",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Samba Rice", "5 Seasonal Vegetable Curries", "Dhal Tempered", "Papadam", "Choice of Meat"],
    description: "An opulent Sri Lankan feast featuring five artisanal curries, crispy papadam, and aromatic samba rice."
  },

  // BURGERS
  {
    id: "bg-1", dbTable: "italian_meal", category: "Burgers",
    name: "Wagyu Beef Burger", price: 2250, rating: 4.9, reviews: 389,
    calories: "790 kcal", prepTime: "14 mins", spice: "Mild",
    trending: true, popular: true, tag: "Trending #1",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85"
    ],
    ingredients: ["200g Flame-Grilled Beef Patty", "Aged Cheddar", "Truffle Aioli", "Caramelized Onions", "Toasted Brioche"],
    description: "Juicy flame-seared beef patty crowned with melted aged cheddar, black truffle aioli, and crisp butter lettuce on warm brioche."
  },
  {
    id: "bg-2", dbTable: "italian_meal", category: "Burgers",
    name: "Double Cheese Burger", price: 2450, rating: 4.9, reviews: 342,
    calories: "890 kcal", prepTime: "15 mins", spice: "Mild",
    trending: true, popular: true, tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Double Smashed Patties", "Double Smoked Gouda & Cheddar", "Pickled Jalapenos", "House Burger Sauce"],
    description: "Two seared beef patties layered with molten smoked gouda and sharp cheddar, crispy shallots, and smoky signature sauce."
  },
  {
    id: "bg-3", dbTable: "italian_meal", category: "Burgers",
    name: "Crispy Zinger Burger", price: 1750, rating: 4.8, reviews: 410,
    calories: "720 kcal", prepTime: "12 mins", spice: "Medium-Hot",
    trending: true, popular: true, tag: "Hot & Crispy",
    image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1615557960916-5f4791effe9d?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Buttermilk Spicy Chicken Fillet", "Chipotle Mayo", "Crunchy Slaw", "Brioche Bun"],
    description: "Golden buttermilk-fried spicy chicken breast with chipotle crema, crunchy slaw, and pickles in a toasted potato bun."
  },
  {
    id: "bg-4", dbTable: "italian_meal", category: "Burgers",
    name: "Smokehouse BBQ Burger", price: 2150, rating: 4.7, reviews: 198,
    calories: "810 kcal", prepTime: "15 mins", spice: "Mild",
    trending: false, popular: false, tag: "Smoky",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Chargrilled Beef", "Crispy Onion Rings", "Hickory BBQ Glaze", "Monterey Jack"],
    description: "Chargrilled patty topped with crispy beer-battered onion rings, hickory bourbon glaze, and melted Monterey Jack."
  },

  // PIZZA
  {
    id: "pz-1", dbTable: "italian_meal", category: "Pizza",
    name: "Wood-Fired Seafood Pizza", price: 2950, rating: 4.9, reviews: 276,
    calories: "840 kcal", prepTime: "18 mins", spice: "Mild",
    trending: true, popular: true, tag: "Luxury Pick",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["72-Hr Sourdough Crust", "Tiger Prawns", "Calamari", "Fior di Latte", "Garlic Herb Oil"],
    description: "Hand-stretched Neapolitan sourdough topped with wild tiger prawns, tender calamari, San Marzano tomato, and fresh basil."
  },
  {
    id: "pz-2", dbTable: "italian_meal", category: "Pizza",
    name: "Classic Margherita Pizza", price: 2100, rating: 4.8, reviews: 254,
    calories: "680 kcal", prepTime: "14 mins", spice: "None",
    trending: false, popular: true, tag: "Artisanal",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["San Marzano Tomatoes", "Buffalo Mozzarella", "Sweet Basil", "Extra Virgin Olive Oil"],
    description: "Blistered wood-fired crust with crushed San Marzano tomatoes, creamy buffalo mozzarella, and cold-pressed olive oil."
  },
  {
    id: "pz-3", dbTable: "italian_meal", category: "Pizza",
    name: "BBQ Chicken Pizza", price: 2450, rating: 4.8, reviews: 318,
    calories: "790 kcal", prepTime: "16 mins", spice: "Mild",
    trending: false, popular: true, tag: "Crowd Favorite",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Smoked BBQ Chicken", "Red Onions", "Cilantro", "Mozzarella & Smoked Provolone"],
    description: "Sweet and smoky roasted chicken ribbons, red onion petals, and melted mozzarella finished with fresh cilantro."
  },
  {
    id: "pz-4", dbTable: "italian_meal", category: "Pizza",
    name: "Artisan Pepperoni Pizza", price: 2550, rating: 4.8, reviews: 230,
    calories: "820 kcal", prepTime: "15 mins", spice: "Mild",
    trending: false, popular: false, tag: "Classic",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Crispy Cupped Pepperoni", "Hot Honey Drizzle", "Aged Mozzarella", "Oregano"],
    description: "Crisp-edged pepperoni cups over bubbling mozzarella with a delicate drizzle of chili-infused wildflower honey."
  },

  // PASTA
  {
    id: "ps-1", dbTable: "italian_meal", category: "Pasta",
    name: "Truffle Chicken Alfredo Pasta", price: 2250, rating: 4.9, reviews: 295,
    calories: "740 kcal", prepTime: "16 mins", spice: "None",
    trending: true, popular: true, tag: "Chef's Pick",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Fresh Fettuccine", "24-Month Parmigiano", "Herb-Grilled Chicken", "Black Truffle Cream"],
    description: "Silky handmade fettuccine tossed in velvety Parmigiano-Reggiano cream with chargrilled herb chicken and cracked pepper."
  },
  {
    id: "ps-2", dbTable: "italian_meal", category: "Pasta",
    name: "Baked Wagyu Lasagna", price: 2400, rating: 4.8, reviews: 210,
    calories: "810 kcal", prepTime: "20 mins", spice: "None",
    trending: false, popular: true, tag: "Oven Baked",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Slow-Simmered Bolognese", "Bechamel", "Fresh Pasta Sheets", "Mozzarella Crust"],
    description: "Layers of fresh egg pasta, rich 6-hour ragu, nutmeg bechamel, and golden gratinated mozzarella."
  },
  {
    id: "ps-3", dbTable: "italian_meal", category: "Pasta",
    name: "Spaghetti Carbonara", price: 2050, rating: 4.7, reviews: 168,
    calories: "690 kcal", prepTime: "14 mins", spice: "None",
    trending: false, popular: false, tag: "Roman Classic",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Al Dente Spaghetti", "Pecorino Romano", "Farm Egg Yolk", "Tellicherry Black Pepper"],
    description: "Authentic Roman emulsion of Pecorino Romano, golden egg yolks, crispy smoked beef bacon, and freshly cracked pepper."
  },

  // SEAFOOD
  {
    id: "sf-1", dbTable: "srilankan_meal", category: "Seafood",
    name: "Grand Seafood Platter", price: 4850, rating: 5.0, reviews: 264,
    calories: "920 kcal", prepTime: "25 mins", spice: "Mild",
    trending: true, popular: true, tag: "Luxury Signature",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Butter-Poached Lobster", "Jumbo Tiger Prawns", "Garlic Calamari", "Seared Red Snapper", "Lemon Herb Butter"],
    description: "An extraordinary coastal centerpiece featuring butter-poached lobster, jumbo prawns, seared reef fish, and crispy calamari."
  },
  {
    id: "sf-2", dbTable: "srilankan_meal", category: "Seafood",
    name: "Garlic Butter Grilled Prawns", price: 3200, rating: 4.9, reviews: 188,
    calories: "560 kcal", prepTime: "16 mins", spice: "Mild",
    trending: false, popular: true, tag: "Ocean Fresh",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["King Prawns", "Roasted Garlic", "Parsley Butter", "Charred Lemon"],
    description: "Flame-kissed king prawns basted in roasted garlic herb butter and served with charred lemon and saffron aioli."
  },
  {
    id: "sf-3", dbTable: "srilankan_meal", category: "Seafood",
    name: "Lobster Thermidor", price: 6500, rating: 5.0, reviews: 112,
    calories: "780 kcal", prepTime: "28 mins", spice: "None",
    trending: false, popular: false, tag: "Haute Cuisine",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Whole Atlantic Lobster", "Gruyere Crust", "Mustard Veloute", "Tarragon"],
    description: "Succulent lobster meat folded in creamy tarragon mustard veloute, broiled under a golden Gruyere cheese crust."
  },

  // CHINESE, JAPANESE, INDIAN & BBQ
  {
    id: "as-1", dbTable: "chinese_meal", category: "Chinese",
    name: "Wok-Fired Nasi Goreng", price: 1850, rating: 4.8, reviews: 220,
    calories: "730 kcal", prepTime: "16 mins", spice: "Medium",
    trending: false, popular: true, tag: "Chef's Wok",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Kecap Manis Rice", "Chicken Satay Skewers", "Fried Egg", "Prawn Crackers"],
    description: "Caramelized Indonesian-style fried rice crowned with a sunny-side egg, grilled chicken satay, and peanut sauce."
  },
  {
    id: "as-2", dbTable: "chinese_meal", category: "Chinese",
    name: "Imperial Fried Rice", price: 1550, rating: 4.7, reviews: 175,
    calories: "640 kcal", prepTime: "14 mins", spice: "Mild",
    trending: false, popular: false, tag: "Classic Wok",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Long-Grain Rice", "Spring Onions", "Sesame Soy", "Wok-Seared Chicken"],
    description: "High-heat wok-tossed rice with crisp seasonal greens, toasted sesame, and savory soy glaze."
  },
  {
    id: "jp-1", dbTable: "chinese_meal", category: "Japanese",
    name: "Nobu-Style Sushi Set", price: 3450, rating: 4.9, reviews: 194,
    calories: "510 kcal", prepTime: "18 mins", spice: "Mild",
    trending: true, popular: true, tag: "Omakase",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Norwegian Salmon Nigiri", "Spicy Tuna Roll", "Avocado Maki", "Fresh Wasabi"],
    description: "Precision-crafted 12-piece sushi assortment featuring sashimi-grade salmon, yellowfin tuna, and yuzu soy."
  },
  {
    id: "jp-2", dbTable: "chinese_meal", category: "Japanese",
    name: "Artisan Tonkotsu Ramen", price: 2350, rating: 4.8, reviews: 162,
    calories: "690 kcal", prepTime: "15 mins", spice: "Mild",
    trending: false, popular: true, tag: "12-Hr Broth",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Rich Simmered Broth", "Wheat Noodles", "Ajitama Soft Egg", "Charred Chicken", "Nori"],
    description: "Velvety slow-simmered broth over springy ramen noodles with marinated soft-boiled egg, scallions, and sesame oil."
  },
  {
    id: "in-1", dbTable: "srilankan_meal", category: "Indian",
    name: "Charcoal Tandoori Chicken", price: 2150, rating: 4.8, reviews: 204,
    calories: "610 kcal", prepTime: "22 mins", spice: "Medium-Hot",
    trending: false, popular: true, tag: "Clay Oven",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Yogurt & Kashmiri Chili Marinade", "Tandoor Char", "Mint Chutney", "Pickled Red Onions"],
    description: "Half chicken marinated 24 hours in spiced yogurt and roasted over glowing charcoal in our clay tandoor."
  },
  {
    id: "bbq-1", dbTable: "italian_meal", category: "BBQ & Grill",
    name: "Herb-Crusted Grilled Chicken", price: 2350, rating: 4.8, reviews: 179,
    calories: "580 kcal", prepTime: "20 mins", spice: "Mild",
    trending: false, popular: false, tag: "Flame Grilled",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Free-Range Chicken Supreme", "Rosemary Jus", "Truffle Mash", "Charred Asparagus"],
    description: "Succulent flame-grilled chicken breast glazed with rosemary jus over silky truffle potato puree."
  },

  // DESSERTS
  {
    id: "ds-1", dbTable: "bevarages", category: "Desserts",
    name: "Molten Chocolate Lava Cake", price: 1250, rating: 4.9, reviews: 340,
    calories: "520 kcal", prepTime: "12 mins", spice: "None",
    trending: true, popular: true, tag: "Decadent",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["70% Valrhona Dark Chocolate", "Madagascar Vanilla Gelato", "Gold Leaf Dust"],
    description: "Warm dark chocolate cake with a flowing ganache center, paired with Madagascar vanilla bean gelato."
  },
  {
    id: "ds-2", dbTable: "bevarages", category: "Desserts",
    name: "Fudge Walnut Brownies", price: 950, rating: 4.8, reviews: 215,
    calories: "460 kcal", prepTime: "8 mins", spice: "None",
    trending: false, popular: true, tag: "Artisan Bake",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Belgian Cocoa", "Roasted Walnuts", "Salted Caramel Drizzle"],
    description: "Crackly-top Belgian chocolate brownies studded with toasted walnuts and warm sea-salt caramel."
  },
  {
    id: "ds-3", dbTable: "bevarages", category: "Desserts",
    name: "Royal Ice Cream Sundae", price: 1150, rating: 4.8, reviews: 190,
    calories: "490 kcal", prepTime: "6 mins", spice: "None",
    trending: false, popular: false, tag: "Chilled Luxury",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Three Artisan Gelato Scoops", "Hot Fudge", "Toasted Pistachios", "Wafer Crisp"],
    description: "Three artisanal gelato scoops layered with hot Belgian fudge, whipped Chantilly cream, and crushed pistachios."
  },
  {
    id: "ds-4", dbTable: "bevarages", category: "Desserts",
    name: "Basque Burnt Cheesecake", price: 1350, rating: 4.9, reviews: 175,
    calories: "480 kcal", prepTime: "8 mins", spice: "None",
    trending: false, popular: true, tag: "Patisserie",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Cream Cheese", "Caramelized Crust", "Berry Compote"],
    description: "Creamy custard-centered Basque cheesecake with a caramelized top and wild berry coulis."
  },

  // BEVERAGES
  {
    id: "bv-1", dbTable: "bevarages", category: "Beverages",
    name: "Premium Reserve Coffee", price: 850, rating: 4.9, reviews: 390,
    calories: "120 kcal", prepTime: "5 mins", spice: "None",
    trending: true, popular: true, tag: "Starbucks Reserve Style",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Single-Origin Arabica", "Velvet Microfoam", "Ceylon Cinnamon Dust"],
    description: "Small-lot single-origin espresso pulled at 9 bars with velvety microfoam and a hint of Ceylon cinnamon."
  },
  {
    id: "bv-2", dbTable: "bevarages", category: "Beverages",
    name: "Botanical Signature Mocktails", price: 950, rating: 4.8, reviews: 265,
    calories: "140 kcal", prepTime: "6 mins", spice: "None",
    trending: true, popular: true, tag: "Mixology",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Passionfruit Puree", "Fresh Mint", "Sparkling Tonic", "Citrus Zest"],
    description: "Hand-shaken tropical botanicals infused with passionfruit, garden mint, and crisp sparkling tonic."
  },
  {
    id: "bv-3", dbTable: "bevarages", category: "Beverages",
    name: "Cold-Pressed Fresh Juices", price: 780, rating: 4.8, reviews: 192,
    calories: "110 kcal", prepTime: "5 mins", spice: "None",
    trending: false, popular: true, tag: "100% Pure",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Seasonal Tropical Fruits", "Cold-Pressed Extraction", "Zero Added Sugar"],
    description: "Vibrant cold-pressed mango, pineapple, and king coconut blends crafted fresh to order."
  },
  {
    id: "bv-4", dbTable: "bevarages", category: "Beverages",
    name: "Belgian Chocolate Milkshake", price: 1050, rating: 4.8, reviews: 158,
    calories: "420 kcal", prepTime: "6 mins", spice: "None",
    trending: false, popular: false, tag: "Indulgent",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85",
    gallery: ["https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"],
    ingredients: ["Dark Chocolate Gelato", "Organic Milk", "Whipped Cream", "Cocoa Nib"],
    description: "Thick spun Belgian chocolate gelato shake crowned with Chantilly cream and roasted cocoa nibs."
  }
];

// 52+ Curated High-Resolution Food Gallery Images across all categories
window.TGC_GALLERY = [
  { id: 1, title: "Wagyu Truffle Burger", cat: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Double Smash Cheddar", cat: "Burgers", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Crispy Zinger Fillet", cat: "Burgers", img: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Smokehouse BBQ Stack", cat: "Burgers", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Brioche Gourmet Burger", cat: "Burgers", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Charcoal Grill Burger", cat: "Burgers", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80" },
  { id: 7, title: "Classic Diner Melt", cat: "Burgers", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80" },

  { id: 8, title: "Neapolitan Seafood Pizza", cat: "Pizza", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80" },
  { id: 9, title: "Wood-Fired Margherita", cat: "Pizza", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80" },
  { id: 10, title: "BBQ Chicken Flatbread", cat: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
  { id: 11, title: "Artisan Pepperoni", cat: "Pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80" },
  { id: 12, title: "Four Cheese Sourdough", cat: "Pizza", img: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80" },
  { id: 13, title: "Truffle Mushroom Pie", cat: "Pizza", img: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80" },
  { id: 14, title: "Burrata Basil Pizza", cat: "Pizza", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80" },

  { id: 15, title: "Truffle Chicken Alfredo", cat: "Pasta", img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80" },
  { id: 16, title: "Baked Wagyu Lasagna", cat: "Pasta", img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80" },
  { id: 17, title: "Roman Carbonara", cat: "Pasta", img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80" },
  { id: 18, title: "Penne Arrabbiata", cat: "Pasta", img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80" },
  { id: 19, title: "Spaghetti Bolognese", cat: "Pasta", img: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&w=800&q=80" },
  { id: 20, title: "Pesto Tagliatelle", cat: "Pasta", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80" },

  { id: 21, title: "Royal Saffron Biryani", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80" },
  { id: 22, title: "Colombo Chicken Kottu", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80" },
  { id: 23, title: "Ceylon Spice Platter", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80" },
  { id: 24, title: "Heritage Curry Feast", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80" },
  { id: 25, title: "Hyderabadi Dum Biryani", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80" },
  { id: 26, title: "Wok Nasi Goreng", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80" },
  { id: 27, title: "Imperial Fried Rice", cat: "Sri Lankan", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80" },

  { id: 28, title: "Grand Seafood Platter", cat: "Seafood", img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80" },
  { id: 29, title: "Garlic Butter Prawns", cat: "Seafood", img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80" },
  { id: 30, title: "Lobster Thermidor", cat: "Seafood", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80" },
  { id: 31, title: "Pan-Seared Salmon", cat: "Seafood", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80" },
  { id: 32, title: "Nobu Omakase Sushi", cat: "Seafood", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
  { id: 33, title: "Sashimi Nigiri Boat", cat: "Seafood", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80" },
  { id: 34, title: "Grilled Reef Fish", cat: "Seafood", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },

  { id: 35, title: "Charcoal Tandoori", cat: "BBQ & Grill", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80" },
  { id: 36, title: "Herb Grilled Chicken", cat: "BBQ & Grill", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80" },
  { id: 37, title: "Prime Ribeye Steak", cat: "BBQ & Grill", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
  { id: 38, title: "Tonkotsu Ramen Bowl", cat: "BBQ & Grill", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80" },
  { id: 39, title: "Glazed Lamb Chops", cat: "BBQ & Grill", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },

  { id: 40, title: "Molten Lava Cake", cat: "Desserts", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80" },
  { id: 41, title: "Belgian Fudge Brownie", cat: "Desserts", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80" },
  { id: 42, title: "Royal Gelato Sundae", cat: "Desserts", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80" },
  { id: 43, title: "Basque Cheesecake", cat: "Desserts", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80" },
  { id: 44, title: "Espresso Tiramisu", cat: "Desserts", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80" },
  { id: 45, title: "Berry Panna Cotta", cat: "Desserts", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80" },

  { id: 46, title: "Reserve Pour-Over", cat: "Drinks", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" },
  { id: 47, title: "Botanical Mocktail", cat: "Drinks", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80" },
  { id: 48, title: "Cold-Pressed Citrus", cat: "Drinks", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80" },
  { id: 49, title: "Belgian Choco Shake", cat: "Drinks", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80" },
  { id: 50, title: "Iced Caramel Macchiato", cat: "Drinks", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80" },
  { id: 51, title: "Passionfruit Mojito", cat: "Drinks", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80" },
  { id: 52, title: "Artisan Latte Art", cat: "Drinks", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80" }
];
