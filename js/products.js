// Product catalogue.
// variants (optional): [{ name, price, img }] for styles with different prices; img is the photo index.
// price: whole FCFA amount. 0 shows "Price on request" and the item is ordered without a price.
// images: the first image is the card photo. To add a photo, put the .jpg in the product's
// img/<folder>/ and add { src, alt, w, h } here (w and h are the pixel size; they prevent layout jumps).
window.PRODUCTS = [
  {
    id: "photochromic-glasses",
    name: "Anti blue light and photochromic glasses",
    category: "Glasses",
    price: 0,
    // img = index of the matching photo in images below.
    variants: [
      { name: "Photochromic lenses, glasses only", price: 8000, img: 11 },
      { name: "Photochromic lenses with accessories", price: 11000, img: 11 },
      { name: "Anti blue light, browline frame, glasses only", price: 7000, img: 10 },
      { name: "Anti blue light, browline frame with accessories", price: 10000, img: 0 },
      { name: "Anti blue light, classic frame, glasses only", price: 5000, img: 9 },
      { name: "Anti blue light, classic frame with accessories", price: 8000, img: 9 },
      { name: "Anti blue light, rimless frame, glasses only", price: 3000, img: 7 },
      { name: "Anti blue light, rimless frame with accessories", price: 6000, img: 7 },
    ],
    description:
      "Browline, classic and rimless frames with chrome-finish details, in two lens types. Anti blue light lenses filter the blue light from phone and computer screens. Photochromic lenses do the same and also darken outdoors in the sun. Buy the glasses alone, or with accessories (case and cleaning cloth).",
    images: [
      { src: "img/glasses/anti-blue-light-glasses-black-gold-browline.jpg", alt: "Black and gold browline glasses with clear lenses in front of green and grey cases", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-black-silver-browline.jpg", alt: "Black and silver browline glasses on a grey cleaning cloth", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-clear-silver-browline.jpg", alt: "Clear and silver browline glasses on a grey cleaning cloth", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-tortoiseshell-gold-browline.jpg", alt: "Tortoiseshell and gold browline glasses with cases", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-grey-silver-browline.jpg", alt: "Smoky grey and silver browline glasses with cases", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-black-gold-ornate-bridge.jpg", alt: "Black and gold glasses with an ornate metal bridge", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-black-gold-engraved-temples.jpg", alt: "Black and gold glasses with engraved metal temples", w: 960, h: 1280 },
      { src: "img/glasses/rimless-anti-blue-light-glasses-silver-and-gold.jpg", alt: "Two pairs of rimless glasses, one silver and one gold, with black temples", w: 1170, h: 1155 },
      { src: "img/glasses/anti-blue-light-glasses-four-frames-with-case.jpg", alt: "Four pairs of blue light glasses lined up on a green case", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-clear-and-black-frames.jpg", alt: "Side view of clear and black frames with cross details on the hinges", w: 960, h: 1280 },
      { src: "img/glasses/anti-blue-light-glasses-browline-assortment.jpg", alt: "Assortment of black and clear browline glasses with gold metal details", w: 960, h: 1280 },
      { src: "img/glasses/photochromic-glasses-clear-grey-tortoiseshell.jpg", alt: "Clear, grey and tortoiseshell glasses stacked on a display box", w: 896, h: 1195 },
    ],
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    category: "Glasses",
    price: 0,
    variants: [
      { name: "Round metal frame, black lenses, glasses only", price: 7000, img: 1 },
      { name: "Geometric frame, glasses only", price: 3000, img: 2 },
      { name: "Geometric frame with accessories", price: 6000, img: 2 },
      { name: "Women's fashion glasses, oversized tinted", price: 3000, img: 3 },
      { name: "Women's fashion glasses, octagonal tinted", price: 3000, img: 0 },
    ],
    description:
      "Round dark-lens sunglasses with a metal frame in gold, silver or black trim, geometric acetate frames in 7 colour and tint combinations, and tinted fashion glasses for women in oversized, oval and octagonal styles. Geometric frames come alone or with accessories (case and cleaning cloth).",
    images: [
      { src: "img/sunglasses/womens-octagonal-tinted-fashion-glasses-on-model.jpg", alt: "Woman wearing octagonal amber-tinted glasses and holding two more pairs", w: 656, h: 1080 },
      { src: "img/sunglasses/round-black-sunglasses-silver-and-gold-frames.jpg", alt: "Three pairs of round black sunglasses with gold, silver and black metal frames on display stands", w: 580, h: 535 },
      { src: "img/sunglasses/geometric-tinted-sunglasses-7-colours.jpg", alt: "Seven geometric acetate sunglasses in black, tortoiseshell, clear, green, blue and amber tints", w: 986, h: 926 },
      { src: "img/sunglasses/womens-oversized-fashion-sunglasses-7-tints.jpg", alt: "Oversized shield sunglasses for women in brown, amber, green, yellow, black and leopard tints", w: 1170, h: 1145 },
      { src: "img/sunglasses/womens-fashion-glasses-shield-and-oval-tints.jpg", alt: "Women's fashion glasses: colourful shield sunglasses and oval tinted sunglasses", w: 1080, h: 540 },
    ],
  },
  {
    id: "mini-sealer",
    name: "Mini bag sealer",
    category: "Kitchen",
    price: 0,
    variants: [
      { name: "Battery model (white, pink or blue)", price: 2000, img: 0 },
      { name: "Rechargeable USB-C model", price: 2000, img: 3 },
    ],
    description:
      "Seals snack and food bags in one second to keep food fresh for longer. Small enough for a drawer or handbag. Battery models run on 2 × AA batteries (not included); rechargeable models charge by USB-C.",
    images: [
      { src: "img/mini-sealer/mini-bag-sealer-white-and-pink.jpg", alt: "White and pink handheld mini bag sealers", w: 1170, h: 1158 },
      { src: "img/mini-sealer/mini-bag-sealer-blue-open.jpg", alt: "Blue mini bag sealer opened to show the heating strip", w: 720, h: 1280 },
      { src: "img/mini-sealer/mini-bag-sealer-white-battery-compartment.jpg", alt: "White mini sealer with its battery compartment open", w: 1084, h: 1280 },
      { src: "img/mini-sealer/rechargeable-mini-bag-sealer-navy-and-white.jpg", alt: "Navy and white rechargeable mini sealers with their box", w: 1150, h: 1151 },
      { src: "img/mini-sealer/rechargeable-mini-bag-sealer-white-usb-c.jpg", alt: "White and grey rechargeable mini sealer with a USB-C port", w: 1024, h: 1280 },
      { src: "img/mini-sealer/mini-sealer-2000-fcfa-flyer.jpg", alt: "Mini sealer flyer showing the 2000 FCFA price and features", w: 720, h: 1280 },
    ],
  },
  {
    id: "mini-vacuum-sealer",
    name: "Mini vacuum sealer",
    category: "Kitchen",
    price: 10000,
    description:
      "Removes the air and seals the bag so meat, fish and leftovers stay fresh much longer. Compact design with a digital display and one-touch vacuum or seal-only modes.",
    images: [
      { src: "img/vacuum-sealer/mini-vacuum-sealer-green-digital-display.jpg", alt: "Mint green mini vacuum sealer with a digital display", w: 1080, h: 1066 },
      { src: "img/vacuum-sealer/mini-vacuum-sealer-green-with-bags.jpg", alt: "Green vacuum sealer opened on its box next to vacuum bags", w: 810, h: 1080 },
    ],
  },
  {
    id: "wig-hats",
    name: "Wig hats",
    category: "Wig hats",
    price: 10000,
    description:
      "An adjustable baseball cap with hair attached. Put it on and you're ready in seconds. Comes in bob, long straight and long curly styles, in black, brown, ash and blonde.",
    images: [
      { src: "img/wig-hats/wig-hat-black-cap-long-curly-brown-hair.jpg", alt: "Woman wearing a black cap with long curly brown hair attached", w: 1170, h: 1166 },
      { src: "img/wig-hats/wig-hat-black-cap-long-straight-black-hair.jpg", alt: "Woman wearing a black cap with long straight black hair", w: 1170, h: 1173 },
      { src: "img/wig-hats/wig-hat-black-cap-long-wavy-brown-hair.jpg", alt: "Black cap with long wavy brown hair on a mannequin", w: 1140, h: 1158 },
      { src: "img/wig-hats/wig-hat-long-straight-hair-3-colours.jpg", alt: "Black caps with long straight hair in natural black, dark brown and light brown", w: 1163, h: 1151 },
      { src: "img/wig-hats/wig-hat-black-cap-straight-blonde-hair.jpg", alt: "Black cap with straight blonde hair on a mannequin", w: 1170, h: 1158 },
      { src: "img/wig-hats/wig-hat-black-cap-black-bob.jpg", alt: "Black cap with a black bob, shown from three angles", w: 1169, h: 1141 },
      { src: "img/wig-hats/wig-hat-black-cap-ash-brown-bob.jpg", alt: "Black cap with a two-tone ash brown bob", w: 1170, h: 1157 },
      { src: "img/wig-hats/wig-hat-black-cap-bob-dark-and-light-brown.jpg", alt: "Two black caps with bobs in dark brown and light brown", w: 1160, h: 1160 },
      { src: "img/wig-hats/wig-hat-white-cap-brown-bob.jpg", alt: "White cap with a brown bob, shown from three angles", w: 1170, h: 1167 },
    ],
  },
  {
    id: "iphone-cases",
    name: "Chrome-finish iPhone cases",
    category: "Phone cases",
    price: 0,
    variants: [
      { name: "Black leather-look, chrome crosses", price: 5000, img: 0 },
      { name: "Printed design (blue, green or beige)", price: 3500, img: 1 },
    ],
    description:
      "Leather-look iPhone cases with raised chrome-finish cross studs and a raised camera guard. Available for iPhone 16 Pro, with more models and printed designs on request.",
    images: [
      { src: "img/phone-cases/chrome-cross-iphone-16-pro-case-black.jpg", alt: "Black iPhone 16 Pro cases with chrome cross studs in their packaging", w: 960, h: 1280 },
      { src: "img/phone-cases/printed-iphone-cases-six-designs.jpg", alt: "Six printed iPhone cases in black, blue, green and beige", w: 810, h: 1080 },
      { src: "img/phone-cases/printed-iphone-cases-green-blue-grey.jpg", alt: "Green, blue and grey printed iPhone cases", w: 480, h: 509 },
    ],
  },
  {
    id: "juice-blender",
    name: "Mini fruit juice blender",
    category: "Kitchen",
    price: 3000,
    description:
      "Portable 420 ml blender bottle for smoothies and fresh juice anywhere. 1200 mAh battery with USB charging. Available in white, purple, blue and pink.",
    images: [
      { src: "img/juice-blender/mini-fruit-juice-blender-420ml-4-colours.jpg", alt: "Four portable juice blenders in white, purple, blue and pink on their boxes", w: 853, h: 1078 },
    ],
  },
  {
    id: "bracelet-chain",
    name: "Chrome bracelet and chain",
    category: "Jewelry",
    price: 0,
    // Styles with their own price. img = index of the matching photo in images below.
    variants: [
      { name: "Tennis bracelet", price: 6000, img: 7 },
      { name: "Cross-engraved link bracelet", price: 6000, img: 1 },
      { name: "Link bracelet with cross charm", price: 8000, img: 2 },
      { name: "Cross pendant chain and bracelet set", price: 0, img: 0 },
      { name: "Dice and cross bracelet (silver)", price: 0, img: 3 },
      { name: "Dice and cross bracelet (gold tone)", price: 0, img: 5 },
    ],
    description:
      "Chrome-finish chains and bracelets: a cross pendant chain set, cross-engraved link bracelets, dice and cross charm bracelets in silver or gold tone, and sparkling tennis bracelets.",
    images: [
      { src: "img/chrome-bracelet-chain/chrome-cross-pendant-chain-and-bracelet-set.jpg", alt: "Silver chain with a rhinestone cross pendant and a matching bracelet", w: 1170, h: 1173 },
      { src: "img/chrome-bracelet-chain/chrome-cross-engraved-link-bracelet.jpg", alt: "Chrome link bracelet engraved with crosses", w: 1157, h: 1174 },
      { src: "img/chrome-bracelet-chain/chrome-link-bracelet-cross-charm.jpg", alt: "Chrome link bracelet with a small cross charm", w: 1141, h: 1170 },
      { src: "img/chrome-bracelet-chain/chrome-dice-and-cross-bracelet.jpg", alt: "Silver bracelet with dice and cross charms", w: 1170, h: 1158 },
      { src: "img/chrome-bracelet-chain/dice-and-cross-bracelets-silver-and-gold.jpg", alt: "Dice and cross bracelets in silver and gold tone", w: 1170, h: 1163 },
      { src: "img/chrome-bracelet-chain/gold-tone-dice-and-cross-bracelet.jpg", alt: "Gold-tone bracelet with dice and cross charms", w: 1170, h: 1154 },
      { src: "img/chrome-bracelet-chain/silver-rhinestone-tennis-bracelet.jpg", alt: "Silver rhinestone tennis bracelet", w: 1169, h: 1114 },
      { src: "img/chrome-bracelet-chain/silver-tennis-bracelet-on-wrist.jpg", alt: "Silver tennis bracelet worn on a wrist", w: 1170, h: 1171 },
    ],
  },
];
