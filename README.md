# SAHU — Premium Activewear Boutique

SAHU is a premium, beautifully crafted frontend e-commerce platform primarily focused on activewear and street style apparel (t-shirts, hoodies, and boys gym wear). The project features a complete storefront flow, an interactive cart, a mock checkout system, and a comprehensive order management dashboard.

## 🌟 Features

- **Robust Catalog & Shop**: Beautiful product listings featuring smooth animations and a premium glassmorphic visual aesthetic.
- **Shopping Cart**: Fully functional frontend cart sidebar that calculates totals dynamically and manages quantites.
- **Checkout Flow**: Interactive checkout screen with form collection and multiple mock payment methods (Card, UPI, COD).
- **Admin Dashboard Integration**: A simulated order management dashboard with filtering functionality, revenue dashboards, and order tracking.
- **Inventory Simulator**: The add product screen lets you mock inserting a new T-shirt, Hoodie, or Gym Wear piece directly into your storefront.
- **Responsive Layout**: Designed entirely with CSS Grid and Flexbox for mobile, tablet, and desktop compatibility.

## 🛠 Tech Stack

- **HTML5:** Modular semantic HTML to organize the shop, dashboard, checkout and modals within one robust interface.
- **CSS3:** Custom `css/style.css` file focused on premium aesthetics (DM Sans typography, smooth interactions, unminified to remain readable).
- **Vanilla JavaScript:** 
  - `js/data.js` controls the store's state arrays, keeping track of dummy activewear products and seed demo orders.
  - `js/script.js` powers all DOM updates, checkout validation logic, tab switching, and popup animations.
- Google Fonts (`Cormorant Garamond` & `DM Sans`).

## 🚀 Getting Started

To launch the project on your local machine:

1. **Clone or Download the Repository:** Save the folder locally.
2. **Start a Local Server:**
   Using `npx`:
   ```bash
   npx serve
   ```
   Or using standard Python:
   ```bash
   python -m http.server 3000
   ```
   *(Alternatively, just double-click `index.html` on your desktop—but a local server is recommended to prevent any browser CORS issues with importing modules or data.)*
3. **Open:** Open `http://localhost:3000` (or whichever port your server dictates) in your preferred browser.

## 📂 Project Structure

```text
e-commerce/
 ├── index.html           # Main entry point holding the structural elements
 ├── README.md            # The document you are currently reading
 ├── css/
 │   └── style.css        # The complete, cleanly formatted styling sheet
 └── js/
     ├── data.js          # The dummy database (t-shirts, hoodies, etc.)
     └── script.js        # Logic for cart, checkout, dashboard, and toggles
```

## 📝 Roadmap & Enhancements

- **Persistence Layer:** Add `localStorage` logic inside `data.js` so that creating orders or adding to cart persists across browser refreshes.
- **Backend API:** Connect the frontend UI forms to a real server utilizing Node/Express for real database creation.
- **Stripe Integration:** Hook up the checkout flow dummy validation rules to actual Stripe or Razorpay endpoints.

---
*Created with ♥ in India*
