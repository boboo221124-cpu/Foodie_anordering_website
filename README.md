# Foodie – Online Food Ordering System

A frontend-only food ordering website. Customers can browse food, search and filter, fill a cart, check out, and view their order history. Built as a learning project with plain HTML, CSS and JavaScript.

## Features

- Homepage with hero, search, categories, popular food, special offers, reviews and footer
- Menu page with 18 products, live search by name and category filter
- Shopping cart: add, remove, increase and decrease quantity (1 to 20), automatic totals
- Cart counter in the navigation bar, saved after refresh (LocalStorage)
- Checkout with validation (name, phone, optional email, address for delivery)
- Delivery options (Standard, Pickup) and payment options (Cash on Delivery, simulated online)
- Unique order numbers such as `FD-260612-7K2Q`
- My Orders page with order details and demo statuses
- Responsive layout for desktop, tablet and mobile

## Technologies

HTML5, CSS3 (Flexbox, Grid, Media Queries), Vanilla JavaScript (ES6+), LocalStorage.
Extras loaded from the internet: Google Fonts (Poppins), Font Awesome icons, Unsplash food photos.

## Folder structure

```
Food-Ordering-System/
├── index.html            Homepage
├── pages/
│   ├── menu.html         Food menu
│   ├── cart.html         Shopping cart
│   ├── checkout.html     Checkout
│   └── orders.html       My orders
├── css/
│   ├── style.css         Colours, header, hero, footer, buttons
│   ├── menu.css          Product cards, cart, checkout, orders
│   └── responsive.css    Tablet and mobile layouts
├── js/
│   ├── products.js       Product and category data
│   ├── main.js           Shared helpers, LocalStorage, header/footer, homepage
│   ├── cart.js           Cart actions and cart page
│   ├── menu.js           Menu search and filter
│   ├── checkout.js       Checkout validation and order saving
│   └── orders.js         Order history page
├── images/
│   └── placeholder.svg   Shown when a food photo cannot load
└── README.md
```

## How to run

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the `Food-Ordering-System` folder in VS Code (File > Open Folder).
3. Option A: right-click `index.html` and choose **Open with Default Browser**, or double-click the file.
4. Option B (recommended): install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.

No installation, build step or server is needed. An internet connection is needed for fonts, icons and food photos.

## How the JavaScript files work together

Every page loads the scripts in this order: `products.js` (data), `main.js` (shared helpers), `cart.js` (cart logic), then the page's own script (`menu.js`, `checkout.js` or `orders.js`).

LocalStorage keys: `foodie_cart` (list of `{ id, quantity }`) and `foodie_orders` (list of order objects).

## Pricing rules (change them at the top of `js/main.js`)

- Standard delivery fee: $2.50. Pickup is free.
- 10% discount when the subtotal is $30 or more.

## Limitations

- Frontend only: no server, database, accounts or real payments.
- Data is stored in the browser on one device. Clearing browser data deletes the cart and orders.
- Order statuses are a demonstration. Use the "Demo: move to next status" button to change them. They do not reflect real restaurant updates.
- The online payment option is a simulation. No card details are collected.
- Product photos come from Unsplash and may not match each dish exactly. If a photo fails, a placeholder is shown.
