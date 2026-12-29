# JBBM Infra Services — Corporate Website

Official Domain: [https://jbbm.co.in](https://jbbm.co.in)

A modern, responsive, multi-page corporate website built for **JBBM Infra Services** using pure **HTML5**, **CSS3**, **Vanilla JavaScript**, **Font Awesome 6**, and **Google Fonts (`Poppins` & `Inter`)** — with zero frontend frameworks.

---

## 📁 Folder Structure

```text
JBBM-Infra-Services/
│
├── index.html                  # Homepage (Hero slider, welcome, core services, why choose us, process, industries, CTA, gallery preview)
│
├── pages/
│   ├── about.html              # About Us (Company profile, mission, vision, goal, core values)
│   ├── services.html           # Detailed Services (6 dedicated alternating service sections with offerings & benefits)
│   ├── gallery.html            # Interactive Filterable Gallery with full-screen Lightbox
│   └── contact.html            # Contact Details, Validated Inquiry Form & Google Maps placeholder
│
├── css/
│   └── style.css               # Unified design system, components, responsive layout & animations
│
├── js/
│   └── script.js               # Hero slider, sticky nav, dropdown, mobile drawer, scroll reveal, gallery filter/lightbox, form validation
│
├── images/
│   ├── logo.png                # Brand emblem mark (512×512 PNG)
│   ├── slider1.jpg             # Hero Slide 1 (16:9)
│   ├── slider2.jpg             # Hero Slide 2 (16:9)
│   ├── slider3.jpg             # Hero Slide 3 (16:9)
│   ├── welcome.jpg             # Welcome & About feature image (4:3)
│   ├── service-housekeeping.jpg
│   ├── service-security.jpg
│   ├── service-manpower.jpg
│   ├── service-technical.jpg
│   ├── service-facility.jpg
│   ├── service-support.jpg
│   └── gallery/                # 9 optimized category gallery images (lazy-loaded)
│
└── README.md
```

---

## ✨ Features Implemented

- **Premium Corporate Design System**: Navy (`#0B1F3A`), Royal Blue (`#1456B0`), White, and subtle Amber-Orange (`#E67E22`) accents with `Poppins` headings and `Inter` body text.
- **Consistent Sticky Header & Multi-Column Footer**: Shared across all pages with top utility bar, Services dropdown menu, active page highlighting, mobile hamburger drawer, and scroll progress indicator.
- **Homepage Hero Image Slider**: 3 full-width slides with automatic advance (4.8s), prev/next arrows, dot indicators, smooth zoom-fade transitions, pause-on-hover, keyboard navigation, and mobile touch/swipe support.
- **Interactive Gallery & Lightbox**: Category filter pills (`All`, `Housekeeping`, `Security`, `Manpower`, `Technical Services`, `Facility Management`) plus full-screen Lightbox with keyboard arrows/Esc and image counter.
- **Client-Side Contact Form Validation**: Validates required fields, email format, and 10-digit mobile number with inline error messages. Pre-selects the service dropdown when opened via `?service=...` links from the Services page.
- **Floating WhatsApp & Back-to-Top Buttons**: Present on every page with pre-filled inquiry message.
- **Scroll Animations**: Smooth `IntersectionObserver` reveal animations respecting `prefers-reduced-motion`.
- **On-Page SEO**: Unique `<title>`, meta description/keywords, Open Graph tags, canonical URLs, semantic HTML5, proper heading hierarchy, and `Organization` JSON-LD structured data (verified info only).
- **Responsive Design**: Tested layouts using CSS Flexbox, Grid, and media queries across desktop, laptop, tablet, and mobile screens.

---

## ⚠️ Pre-Launch Checklist (Replace Placeholders)

To ensure no invented or unverified company details are published, the following placeholders are intentionally included and must be replaced with official company data before going live:

1. **Phone Number**: Search for `[Add Company Phone Number]` across all HTML files and replace with the verified phone number.
2. **Email Address**: Search for `[Add Official Email Address]` across all HTML files and replace with the official email address.
3. **Office Address**: Search for `[Add Registered Office Address]` across all HTML files and replace with the full registered office address.
4. **WhatsApp Number**: Replace `910000000000` inside `https://wa.me/910000000000?...` links across all HTML files with the official WhatsApp number (country code + digits, no `+` or spaces).
5. **Social Media Links**: Replace `href="#"` placeholders inside `.topbar__social` and `.footer-social` with official Facebook, LinkedIn, Instagram, and X/Twitter URLs.
6. **Google Maps Embed**: In `pages/contact.html`, replace the `.map-placeholder` block inside `.map-wrapper` with the official Google Maps `<iframe>` embed code for the office location.
7. **Contact Form Backend**: The inquiry form (`#contactForm` in `pages/contact.html`) validates inputs locally and honestly states that no backend is connected yet. Connect it to your server API, PHP mailer, or a form service such as Formspree / Web3Forms / EmailJS before launch, then update the submit handler in `js/script.js`.
8. **Optional Photography Swap**: Representative corporate visuals are included in `images/` and `images/gallery/`. Whenever real, approved photos of JBBM Infra Services' team, housekeeping operations, or client sites become available, replace those files using the same filenames and `4:3` / `16:9` aspect ratios.

---

## 🚀 How to Run Locally

Because this is a pure static website, no `npm install` or build step is required.

### Option 1: Open directly in a browser
Double-click `index.html` to view the website locally.

### Option 2: Run with a local HTTP server (Recommended)
Using Python:
```powershell
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

Or using VS Code:
Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

---

## 🌐 Deployment Guide

You can host this static website on any web hosting provider:

1. **cPanel / Shared Hosting (Apache/Nginx)**:
   Upload the entire contents of this folder (`index.html`, `pages/`, `css/`, `js/`, `images/`) into `public_html/` for `jbbm.co.in`.
2. **Netlify / Vercel / Cloudflare Pages**:
   Connect your Git repository or drag-and-drop the project folder. No build command is needed; publish directory is `.` (root).
3. **GitHub Pages**:
   Push to a GitHub repository, enable **Pages** on the `main` branch root folder, and configure custom domain `jbbm.co.in` with HTTPS enabled.

After deploying, verify:
- HTTPS is forced and redirects `http://` → `https://`.
- All image paths, dropdown links, and internal `pages/*.html` routes resolve cleanly.
- Submit a real test inquiry once backend integration is connected.
- Test the floating WhatsApp link on both mobile and desktop.

---

© 2026 **JBBM Infra Services**. All Rights Reserved.
