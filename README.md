# ulrichMarket

A static online shop: plain HTML, CSS and JavaScript, with no build step. Customers add products to a cart and send the order to the shop on WhatsApp. Prices are in FCFA (XAF).

## Open it

- **Quickest:** double-click `index.html`.
- **Local server** (recommended, closer to how it runs online): `npx serve .` then open the address it prints.

## Change shop settings

Edit `js/config.js`:

- `whatsappNumber`: the number orders are sent to, digits only with the country code (for example `237670741343`).
- `tiktokUrl`: the TikTok profile linked in the footer. Leave it empty (`""`) to hide the link.
- `name`, `tagline`: the shop name and tagline.

## Edit products and prices

Everything is in `js/products.js`, one block per product.

- `price`: a whole FCFA amount, for example `10000`. `0` shows "Price on request".
- `variants` (optional): styles that have their own price, e.g. `{ name: "Tennis bracelet", price: 6000, img: 7 }`. `img` is the position of the matching photo in `images`, counting from 0. When a product has variants, the card shows "From …" the lowest price.
- `description`: the text shown in the product window.

## Add photos

1. Save the photo as a `.jpg` in the product's folder under `img/` (e.g. `img/wig-hats/`).
2. Give it a descriptive lowercase name with hyphens, which helps Google Images: `wig-hat-black-cap-red-curly-hair.jpg`, not `IMG_1234.jpg`.
3. Add a line to that product's `images` in `js/products.js`:
   ```js
   { src: "img/wig-hats/wig-hat-black-cap-red-curly-hair.jpg", alt: "Black cap with long red curly hair", w: 1170, h: 1170 },
   ```
   `alt` describes the photo in one sentence. `w`/`h` are its size in pixels (right-click the file > Properties > Details).

The first photo in the list is the one shown on the product card. `hero` (optional) picks a different photo, by position, for the 3D carousel so the two don't repeat.

## Image folders

| Folder | Product |
| --- | --- |
| `img/glasses/` | Anti blue light and photochromic glasses |
| `img/mini-sealer/` | Mini bag sealer |
| `img/vacuum-sealer/` | Mini vacuum sealer |
| `img/wig-hats/` | Wig hats |
| `img/phone-cases/` | Chrome-finish iPhone cases |
| `img/juice-blender/` | Mini fruit juice blender |
| `img/chrome-bracelet-chain/` | Chrome bracelet and chain |
| `img/sunglasses/` | Sunglasses |
| `img/unsorted/` | Photos not shown on the site (duplicates, cluttered shots, items not yet listed) |

## Put it online (GitHub Pages)

1. Push this folder to a GitHub repository.
2. In the repository go to **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://<your-user>.github.io/<repo>/` after a minute.

Netlify works too: drag the folder onto app.netlify.com/drop.

## Files

- `index.html`: page structure and SEO tags
- `css/styles.css`: layout and colours (light and dark mode)
- `css/effects3d.css`, `js/effects3d.js`: 3D carousel, card tilt, flip and cube animations (turned off when the device asks for reduced motion)
- `js/app.js`: product grid, filters, product window, cart and WhatsApp order
