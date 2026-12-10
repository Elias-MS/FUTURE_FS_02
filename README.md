# Grand Horizon Hotel — Website

A complete, professional, responsive hotel website built as a live demo for a local business pitch.

---

## 📸 Screenshots

> Replace this section with actual screenshots once the site is live.

---

## 🌐 Live Demo

> **[Live Demo URL — add after deploying to GitHub Pages or Netlify]**

---

## ✨ Features

| Feature | Detail |
|---|---|
| Multi-page site | Home, Rooms, Booking, About, Contact |
| Luxury design | Navy, gold & white colour scheme, serif + sans-serif typography |
| Hero slideshow | 3-slide auto-rotating hero with indicators |
| Quick booking bar | Inline date/guest picker on homepage hero |
| Room listings | Filterable cards with images, amenities, specs, pricing |
| Booking inquiry form | Full validation, WhatsApp & email submission |
| Contact form | Opens default email client with pre-filled message |
| Google Maps embed | Embedded location map (placeholder URL — update required) |
| Gallery with lightbox | 6-image grid, click-to-expand lightbox |
| Scroll animations | Fade-in-up effects triggered on scroll |
| Animated counters | Numbers animate when scrolled into view |
| WhatsApp float button | Fixed chat button on all pages |
| Back to top button | Appears after scrolling 400px |
| Fully responsive | Mobile, tablet, laptop, desktop |
| SEO-ready | Meta titles, descriptions, semantic HTML, alt text |
| Accessible | ARIA labels, keyboard navigation, semantic elements |

---

## 🛠 Technologies

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, Grid, Flexbox, animations
- **JavaScript ES6** — vanilla JS, no frameworks required
- **Google Fonts** — Cormorant Garamond + Montserrat
- **Font Awesome 6** — icons via CDN
- **Unsplash** — high-quality placeholder images (replace with hotel's real photos)

---

## 📁 Folder Structure

```
hotel-website/
├── index.html          Homepage
├── rooms.html          Rooms & Suites listing page
├── booking.html        Booking inquiry form page
├── about.html          About the hotel page
├── contact.html        Contact & location page
├── css/
│   └── style.css       All styles (variables, layout, components, responsive)
├── js/
│   └── script.js       All JavaScript (slider, forms, animations, validation)
├── images/             → Place hotel's real photos here
├── README.md           This file
└── .gitignore          Git ignore rules
```

---

## ⚙️ Setup & Customisation

### 1. Run locally
Open `index.html` in any browser — no server required.
For best results with XAMPP: place in `htdocs/hotel-website/` and visit `http://localhost/hotel-website/`.

### 2. Update hotel details

**In `js/script.js`** (top of file):
```js
const HOTEL_CONFIG = {
  name: "Grand Horizon Hotel",       // ← Real hotel name
  whatsapp: "1234567890",            // ← Real WhatsApp number (digits only, with country code)
  email: "reservations@...",         // ← Real email address
};
```

**Search for `<!-- UPDATE:` comments** in all HTML files — each marks a placeholder to replace:
- Hotel name
- Address
- Phone number
- Email address
- WhatsApp number
- Google Maps embed URL
- Social media URLs
- Room prices (currently labelled "Demo Price")

### 3. Replace images
Add real hotel photos to the `images/` folder and update the `src` attributes in the HTML.
Current images load from Unsplash CDN — they require an internet connection.

### 4. Update the Google Maps embed
In `index.html` and `contact.html`, replace the `<iframe src="...">` with the hotel's actual
Google Maps embed URL. Get it from Google Maps → Share → Embed a map → Copy HTML.

---

## 🚀 Deployment

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial hotel website launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/grand-horizon-hotel.git
git push -u origin main
```
Then in the GitHub repo → Settings → Pages → Deploy from branch `main` → `/ (root)`.

### Netlify (Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Drag the entire `hotel-website/` folder onto the deploy zone
3. Done — live in seconds

---

## ⚠️ Important Disclaimers

- **Inquiry only:** The booking form does not confirm reservations. It sends an inquiry to the hotel
  via WhatsApp or email. The hotel team must respond to confirm availability.
- **Demo prices:** All prices (e.g. $120/night) are labelled "Demo Price" and must be updated.
- **Demo amenities:** Items marked "Demo Placeholder" need confirmation from the hotel owner.
- **Placeholder images:** Unsplash photos require internet access and must be replaced with
  the hotel's real photography for the production website.
- **Maps:** The embedded map shows a placeholder location — update with the real hotel coordinates.

---

## 📋 Customisation Checklist

- [ ] Update hotel name, address, phone, email in all pages
- [ ] Update WhatsApp number in `script.js` and all HTML files
- [ ] Replace placeholder images with real hotel photos
- [ ] Update Google Maps embed URL in `index.html` and `contact.html`
- [ ] Confirm and update room prices
- [ ] Confirm which amenities the hotel actually offers (remove "Demo Placeholder" tags)
- [ ] Add real social media URLs (Facebook, Instagram, Twitter, TripAdvisor)
- [ ] Update team section in `about.html` with real staff names and photos
- [ ] Update the "Awards" section with real hotel accolades
- [ ] Add a real favicon (`images/favicon.ico` or `.png`)
- [ ] Deploy to GitHub Pages or Netlify
- [ ] Add live demo URL to this README

---

## 👤 Author

Built as a live pitch demo for a local hotel owner.

---

## 📄 License

This project was built for demonstration and pitch purposes.
Unsplash images are used under the [Unsplash License](https://unsplash.com/license).
