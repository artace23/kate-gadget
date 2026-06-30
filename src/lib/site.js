
// Central business contact + site configuration
export const SITE = {
  name: "Kate Original Gadgets",
  short: "Kate Gadgets",
  phone: "+1 (555) 102-3040",
  phoneRaw: "+15551023040",
  whatsapp: "15551023040", // digits only, no +
  messenger: "katoriginalgadgets", // facebook page username
  email: "hello@kategadgets.com",
};

export const CATEGORIES = [
  { name: "Smartphones", tagline: "Flagship & 5G phones", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/a38295d02_generated_91b66f9e.png" },
  { name: "Laptops", tagline: "Ultrabooks & pro machines", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/da53e37d2_generated_d53ad438.png" },
  { name: "Gaming", tagline: "Consoles & controllers", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/cfffd75bd_generated_7fa9dfd1.png" },
  { name: "Tablets", tagline: "Pro & everyday tablets", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/e4c9afe21_generated_25023450.png" },
  { name: "Wearables", tagline: "Smartwatches & bands", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/cc827105d_generated_ce36359a.png" },
  { name: "Accessories", tagline: "Audio, charging & more", image: "https://media.db.com/images/public/6a434d00000ffc3940c4721a/6b55a6e2c_generated_22296dc4.png" },
];

export const HERO_IMAGE = "https://media.db.com/images/public/6a434d00000ffc3940c4721a/208dfe486_generated_32a88434.png";
export const STORE_IMAGE = "https://media.db.com/images/public/6a434d00000ffc3940c4721a/7f6dac2cd_generated_6df64829.png";

export function waLink(text) {
  const msg = encodeURIComponent(text || "Hi! I'd like to inquire about a gadget.");
  return `https://wa.me/${SITE.whatsapp}?text=${msg}`;
}
export function messengerLink() {
  return `https://m.me/${SITE.messenger}`;
}
export function telLink() {
  return `tel:${SITE.phoneRaw}`;
}

export function formatPrice(n) {
  if (n === undefined || n === null) return "";
  return "₱" + Number(n).toLocaleString("en-PH");
}