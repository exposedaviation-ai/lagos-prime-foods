# Lagos Prime Foods — Wholesale Food Distribution Website

A beginner-friendly, commercial-quality static website built with **HTML5**, **CSS3**, and **vanilla JavaScript** for **Lagos Prime Foods** (a fictional Nigerian food distribution and wholesale business).

> **Important Note:** All business details, Nigerian Naira (`₦`) prices, and customer testimonials in this project are **illustrative demo examples** only. The WhatsApp links use a placeholder phone number (`2348000000000`) that you must replace before publishing for a real business.

---

## Project Structure

```text
lagos-prime-foods/
├── index.html          # Semantic HTML5 page structure and content
├── styles.css          # Colour palette, typography, layout, and mobile responsiveness
├── script.js           # Mobile menu, product filters, enquiry pre-fill, and form validation
├── README.md           # Setup and customisation guide
└── images/             # Local Nigerian food and warehouse photography
    ├── hero-lagos-foods.jpg
    ├── about-warehouse.jpg
    ├── product-rice.jpg
    ├── product-beans.jpg
    ├── product-garri.jpg
    ├── product-palm-oil.jpg
    ├── product-maize.jpg
    └── product-egusi.jpg
```

---

## How to Run the Website Locally

### Option 1: Open directly in your browser (Quickest)
1. Open your file explorer and navigate to `01-WEBSITES/lagos-prime-foods/`.
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

### Option 2: Run with a local web server (Recommended)
Running a local server mimics how a real web host serves files. Open PowerShell or a terminal inside `01-WEBSITES/lagos-prime-foods/` and run **one** of these options:

- **Using VS Code Live Server (Easiest for beginners):**
  1. Open the `lagos-prime-foods` folder in VS Code.
  2. Install the **Live Server** extension.
  3. Right-click `index.html` and click **Open with Live Server**.

- **Using Node.js (`npx`):**
  ```powershell
  npx http-server -p 8000
  ```
  Then open `http://127.0.0.1:8000` in your browser.

- **Using Python (if installed from python.org):**
  ```powershell
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

---

## How to Customise This Website

### 1. Replace the Placeholder WhatsApp Number
1. Open `script.js` in your code editor.
2. Find `SITE_CONFIG` at the very top of the file:
   ```js
   const SITE_CONFIG = {
     whatsappNumber: '2348000000000',
     businessName: 'Lagos Prime Foods',
   };
   ```
3. Replace `'2348000000000'` with your real WhatsApp number in international format **without** `+`, spaces, or dashes (for example, `'2348031234567'`).
4. Also search `index.html` for `2348000000000` and update the static fallback `href` attributes and visible display text (`+234 800 000 0000`).

### 2. Update Business Information
Open `index.html` and edit:
- **Page title & SEO description** in `<head>`.
- **Brand name & tagline** inside `<header>` and `<footer>`.
- **About Us story** inside `<section id="about">`.
- **Warehouse address, dispatch hours, and email** inside `<aside class="contact-info-card">` in `<section id="contact">`.
- **Testimonials** inside `<section id="testimonials">` (remove the "Illustrative" labels only once you replace them with real, verified customer quotes).

### 3. Update Product Prices & Catalogue Items
Open `index.html` and look inside `<div class="product-grid" id="product-grid">`. Each product is an `<article class="product-card">` block:
- Change the product title (`<h3 class="product-title">`).
- Update the pack size (`<span class="product-meta">`).
- Update the price (`<span class="price-value">&#8358;78,500 ...`).
- Update the `data-product="..."` attribute on both the **Enquire Now** button and **WhatsApp** link so pre-filled enquiries match the new name.
- Replace **"Illustrative Sample Price"** with **"Wholesale Price"** once you are displaying real supplier rates.

### 4. Replace Product or Hero Images
1. Save your new `.jpg` or `.webp` photos into the `images/` folder.
2. Keep the same filenames (`product-rice.jpg`, etc.) **or** update the `src="images/..."` and `alt="..."` attributes in `index.html`.
3. Aim for landscape images around `800x600` (4:3 ratio) for product cards and `1200x900` for the hero image so the layout stays sharp and fast.

### 5. Customise Colours & Fonts
Open `styles.css` and edit the CSS custom properties inside `:root { ... }` at the top of the file:
- `--color-forest-900` / `--color-forest-800`: Deep forest green tones.
- `--color-cream-50` / `--color-cream-100`: Warm cream page backgrounds.
- `--color-accent-600` / `--color-accent-500`: Burnt orange buttons and accents.

### 6. Connecting the Contact Form to a Real Server Later
Right now, the form in `script.js` validates inputs in the browser and displays a **Demo Validation Successful** banner without sending data anywhere. When you are ready to receive real email submissions on a live website, you can connect the `<form>` to a static form backend such as **Formspree**, **Web3Forms**, or your own Node.js/Python API endpoint.
