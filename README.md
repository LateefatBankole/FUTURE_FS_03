# FUTURE_FS_03: Phoenix Couture Website (Task 3)

**Local Business Website and Live Pitch Project | Future Interns Full Stack Web Development Internship, 2026**

A responsive website for **Phoenix Couture**, a male fashion designer and custom tailor in Igbogbo, Ikorodu, Lagos State, Nigeria. The owner agreed to a live demo of this site.

**Live demo:** https://lateefatbankole.github.io/FUTURE_FS_03/

**Pitch explanation:** see [PITCH.md](PITCH.md)

## About the business

Phoenix Couture makes male fashion that blends cultural elegance with a streetwear edge, for boys and men. Its tagline is "Crafting Confidence, Stitch by Stitch". It sells senator wear, kaftans, agbada, jalabiya, shirts, trousers, joggers and caps, and sews school uniforms.

- **Address:** 2, Teacher's Quarter, Agbalumo, Oreyo, Igbogbo, Ikorodu, Lagos State
- **Hours:** Monday to Saturday, 9am to 6pm. Closed on Sundays.
- **Phone and WhatsApp:** +234 905 656 3947
- **Instagram and TikTok:** @phoe.nixcouture

## What the website does

- Shows the full price list for adult and children's wear, exactly as the business publishes it.
- Explains that school uniform prices depend on the style and the quantity.
- Displays a gallery of the business's work.
- Allows customers to select a style and enter their order details. Submitting the form generates a pre-filled WhatsApp message addressed to the business, allowing customers to complete their enquiry directly.
- Shows the address, opening hours, phone number, social links and a Google Maps link.
- Works on phones, tablets and desktops.

## SEO

- A descriptive page title and meta description with the business name and location.
- Open Graph tags, so links look good when shared on WhatsApp and social media.
- `LocalBusiness` structured data (schema.org `ClothingStore`) with the address, hours, phone number and social profiles.
- `robots.txt` and `sitemap.xml`.
- Descriptive alt text on every image, and lazy loading for the gallery.

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox, responsive layout)
- JavaScript (no framework or backend)
- Google Fonts: Bodoni Moda and Work Sans
- Hosting: GitHub Pages

## Project structure

```text
FUTURE_FS_03/
├── images/
│   ├── gallery-1.jpg
│   ├── gallery-2.jpg
│   ├── gallery-3.jpg
│   ├── gallery-4.jpg
│   ├── logo.jpg
│   └── phoenix.png
├── index.html
├── styles.css
├── script.js
├── robots.txt
├── sitemap.xml
├── PITCH.md
└── README.md
```

## Run locally

No installation is needed. Open `index.html` in a browser, or in VS Code right-click `index.html` and choose **Open with Live Server**.

## Deploy on GitHub Pages

1. Push the code to the `main` branch.
2. On GitHub, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute the site is live at https://lateefatbankole.github.io/FUTURE_FS_03/.

## Updating the content

- **Prices and styles:** edit the two lists in the `#prices` section of `index.html`. The style dropdown in the order form reads from those lists automatically.
- **WhatsApp number:** change `WHATSAPP_NUMBER` at the top of `script.js`, and the `wa.me` links in `index.html`.
- **Photos:** replace the files in `images/` and keep the same names, or update the `src` and `alt` text in `index.html`.

## Credits

The business name, logo, prices, photos and contact details were supplied by Phoenix Couture. Website design and development by [Lateefat Adetoun Bankole](https://github.com/LateefatBankole).

## Author

**Lateefat Adetoun Bankole**

Full Stack Web Development Intern | Future Interns

- GitHub: https://github.com/LateefatBankole
- LinkedIn: https://www.linkedin.com/in/lateefat-bankole-39405724b
- Email: lateefatadetoun4@gmail.com
