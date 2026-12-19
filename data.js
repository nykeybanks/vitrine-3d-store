import { PRODUCT_MEDIA } from './media.js';

export const IMG_DIR = './img/';

export const CATEGORY_LABELS = {
  clothing: 'Clothing',
  caps: 'Accessories',
  bags: 'Bags',
  shoes: 'Shoes'
};

// Uploaded media supplies product/color/SKU names, not commercial metadata.
// Every archive entry is preserved; only featured items occupy the finite 3D room.
const PRODUCTS = [
  {
    "id": "vis-064",
    "sku": "VIS-064",
    "cat": "clothing",
    "title": "QYX Anorak Expedition Look",
    "kind": "Platinum Black \u00b7 VIS-064 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/anorak-expedition-look/platinum-black/VIS-064/01-transparent.webp",
    "thumbnail": "./img/products/anorak-expedition-look/platinum-black/VIS-064/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/anorak-expedition-look/platinum-black/VIS-064/01-transparent.webp",
      "./img/products/anorak-expedition-look/platinum-black/VIS-064/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-073",
    "sku": "VIS-073",
    "cat": "clothing",
    "title": "QYX Anorak Trouser Set",
    "kind": "Champagne \u00b7 VIS-073 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/anorak-trouser-set/champagne/VIS-073/01-transparent.webp",
    "thumbnail": "./img/products/anorak-trouser-set/champagne/VIS-073/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/anorak-trouser-set/champagne/VIS-073/01-transparent.webp",
      "./img/products/anorak-trouser-set/champagne/VIS-073/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-007",
    "sku": "VIS-007",
    "cat": "clothing",
    "title": "QYX Articulated Cargo",
    "kind": "Champagne Black \u00b7 VIS-007 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/articulated-cargo/champagne-black/VIS-007/01-transparent.webp",
    "thumbnail": "./img/products/articulated-cargo/champagne-black/VIS-007/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/articulated-cargo/champagne-black/VIS-007/01-transparent.webp",
      "./img/products/articulated-cargo/champagne-black/VIS-007/02-studio.webp",
      "./img/products/articulated-cargo/champagne-black/VIS-007/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-088",
    "sku": "VIS-088",
    "cat": "clothing",
    "title": "QYX Articulated Cargo",
    "kind": "Champagne Black \u00b7 VIS-088 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/articulated-cargo/champagne-black/VIS-088/01-transparent.webp",
    "thumbnail": "./img/products/articulated-cargo/champagne-black/VIS-088/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/articulated-cargo/champagne-black/VIS-088/01-transparent.webp",
      "./img/products/articulated-cargo/champagne-black/VIS-088/02-studio.webp",
      "./img/products/articulated-cargo/champagne-black/VIS-088/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-004",
    "sku": "VIS-004",
    "cat": "clothing",
    "title": "QYX Articulated Cargo",
    "kind": "Platinum Black \u00b7 VIS-004 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/articulated-cargo/platinum-black/VIS-004/01-transparent.webp",
    "thumbnail": "./img/products/articulated-cargo/platinum-black/VIS-004/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/articulated-cargo/platinum-black/VIS-004/01-transparent.webp",
      "./img/products/articulated-cargo/platinum-black/VIS-004/02-studio.webp",
      "./img/products/articulated-cargo/platinum-black/VIS-004/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-090",
    "sku": "VIS-090",
    "cat": "clothing",
    "title": "QYX Articulated Cargo",
    "kind": "Platinum Black \u00b7 VIS-090 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/articulated-cargo/platinum-black/VIS-090/01-transparent.webp",
    "thumbnail": "./img/products/articulated-cargo/platinum-black/VIS-090/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/articulated-cargo/platinum-black/VIS-090/01-transparent.webp",
      "./img/products/articulated-cargo/platinum-black/VIS-090/02-studio.webp",
      "./img/products/articulated-cargo/platinum-black/VIS-090/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-091",
    "sku": "VIS-091",
    "cat": "clothing",
    "title": "QYX Articulated Technical Trouser",
    "kind": "Graphite \u00b7 VIS-091 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/articulated-technical-trouser/graphite/VIS-091/01-transparent.webp",
    "thumbnail": "./img/products/articulated-technical-trouser/graphite/VIS-091/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/articulated-technical-trouser/graphite/VIS-091/01-transparent.webp",
      "./img/products/articulated-technical-trouser/graphite/VIS-091/02-studio.webp",
      "./img/products/articulated-technical-trouser/graphite/VIS-091/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-093",
    "sku": "VIS-093",
    "cat": "clothing",
    "title": "QYX Athletic Shorts",
    "kind": "Champagne Black \u00b7 VIS-093 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/athletic-shorts/champagne-black/VIS-093/01-transparent.webp",
    "thumbnail": "./img/products/athletic-shorts/champagne-black/VIS-093/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/athletic-shorts/champagne-black/VIS-093/01-transparent.webp",
      "./img/products/athletic-shorts/champagne-black/VIS-093/02-studio.webp",
      "./img/products/athletic-shorts/champagne-black/VIS-093/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-049",
    "sku": "VIS-049",
    "cat": "caps",
    "title": "QYX Baseball Cap",
    "kind": "Champagne Black \u00b7 VIS-049 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/baseball-cap/champagne-black/VIS-049/01-transparent.webp",
    "thumbnail": "./img/products/baseball-cap/champagne-black/VIS-049/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/baseball-cap/champagne-black/VIS-049/01-transparent.webp",
      "./img/products/baseball-cap/champagne-black/VIS-049/02-studio.webp",
      "./img/products/baseball-cap/champagne-black/VIS-049/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "crop-012",
    "sku": "CROP-012",
    "cat": "caps",
    "title": "QYX Baseball Cap",
    "kind": "Obsidian \u00b7 CROP-012 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/baseball-cap/obsidian/CROP-012/01-transparent.webp",
    "thumbnail": "./img/products/baseball-cap/obsidian/CROP-012/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/baseball-cap/obsidian/CROP-012/01-transparent.webp",
      "./img/products/baseball-cap/obsidian/CROP-012/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-048",
    "sku": "VIS-048",
    "cat": "caps",
    "title": "QYX Baseball Cap",
    "kind": "Obsidian \u00b7 VIS-048 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/baseball-cap/obsidian/VIS-048/01-transparent.webp",
    "thumbnail": "./img/products/baseball-cap/obsidian/VIS-048/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/baseball-cap/obsidian/VIS-048/01-transparent.webp",
      "./img/products/baseball-cap/obsidian/VIS-048/02-studio.webp",
      "./img/products/baseball-cap/obsidian/VIS-048/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-047",
    "sku": "VIS-047",
    "cat": "caps",
    "title": "QYX Baseball Cap",
    "kind": "Platinum Black \u00b7 VIS-047 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/baseball-cap/platinum-black/VIS-047/01-transparent.webp",
    "thumbnail": "./img/products/baseball-cap/platinum-black/VIS-047/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/baseball-cap/platinum-black/VIS-047/01-transparent.webp",
      "./img/products/baseball-cap/platinum-black/VIS-047/02-studio.webp",
      "./img/products/baseball-cap/platinum-black/VIS-047/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-044",
    "sku": "VIS-044",
    "cat": "caps",
    "title": "QYX Belt Gloves Set",
    "kind": "Graphite \u00b7 VIS-044 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/belt-gloves-set/graphite/VIS-044/01-transparent.webp",
    "thumbnail": "./img/products/belt-gloves-set/graphite/VIS-044/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/belt-gloves-set/graphite/VIS-044/01-transparent.webp",
      "./img/products/belt-gloves-set/graphite/VIS-044/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-038",
    "sku": "VIS-038",
    "cat": "caps",
    "title": "QYX Belt Gloves Set",
    "kind": "Obsidian Champagne \u00b7 VIS-038 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/belt-gloves-set/obsidian-champagne/VIS-038/01-transparent.webp",
    "thumbnail": "./img/products/belt-gloves-set/obsidian-champagne/VIS-038/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/belt-gloves-set/obsidian-champagne/VIS-038/01-transparent.webp",
      "./img/products/belt-gloves-set/obsidian-champagne/VIS-038/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-057",
    "sku": "VIS-057",
    "cat": "clothing",
    "title": "QYX Blazer Travel Look",
    "kind": "Graphite \u00b7 VIS-057 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/blazer-travel-look/graphite/VIS-057/01-transparent.webp",
    "thumbnail": "./img/products/blazer-travel-look/graphite/VIS-057/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/blazer-travel-look/graphite/VIS-057/01-transparent.webp",
      "./img/products/blazer-travel-look/graphite/VIS-057/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-063",
    "sku": "VIS-063",
    "cat": "clothing",
    "title": "QYX Bomber Utility Look",
    "kind": "Obsidian Champagne \u00b7 VIS-063 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/bomber-utility-look/obsidian-champagne/VIS-063/01-transparent.webp",
    "thumbnail": "./img/products/bomber-utility-look/obsidian-champagne/VIS-063/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/bomber-utility-look/obsidian-champagne/VIS-063/01-transparent.webp",
      "./img/products/bomber-utility-look/obsidian-champagne/VIS-063/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-043",
    "sku": "VIS-043",
    "cat": "caps",
    "title": "QYX Cap Gloves Set",
    "kind": "Champagne Black \u00b7 VIS-043 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/cap-gloves-set/champagne-black/VIS-043/01-transparent.webp",
    "thumbnail": "./img/products/cap-gloves-set/champagne-black/VIS-043/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cap-gloves-set/champagne-black/VIS-043/01-transparent.webp",
      "./img/products/cap-gloves-set/champagne-black/VIS-043/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-046",
    "sku": "VIS-046",
    "cat": "caps",
    "title": "QYX Cap Gloves Set",
    "kind": "Obsidian \u00b7 VIS-046 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/cap-gloves-set/obsidian/VIS-046/01-transparent.webp",
    "thumbnail": "./img/products/cap-gloves-set/obsidian/VIS-046/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cap-gloves-set/obsidian/VIS-046/01-transparent.webp",
      "./img/products/cap-gloves-set/obsidian/VIS-046/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-037",
    "sku": "VIS-037",
    "cat": "caps",
    "title": "QYX Cap Gloves Set",
    "kind": "Platinum Black \u00b7 VIS-037 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/cap-gloves-set/platinum-black/VIS-037/01-transparent.webp",
    "thumbnail": "./img/products/cap-gloves-set/platinum-black/VIS-037/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cap-gloves-set/platinum-black/VIS-037/01-transparent.webp",
      "./img/products/cap-gloves-set/platinum-black/VIS-037/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-089",
    "sku": "VIS-089",
    "cat": "clothing",
    "title": "QYX Cargo Jogger",
    "kind": "Obsidian Champagne \u00b7 VIS-089 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/cargo-jogger/obsidian-champagne/VIS-089/01-transparent.webp",
    "thumbnail": "./img/products/cargo-jogger/obsidian-champagne/VIS-089/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cargo-jogger/obsidian-champagne/VIS-089/01-transparent.webp",
      "./img/products/cargo-jogger/obsidian-champagne/VIS-089/02-studio.webp",
      "./img/products/cargo-jogger/obsidian-champagne/VIS-089/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-002",
    "sku": "CROP-002",
    "cat": "clothing",
    "title": "QYX Cargo Shorts",
    "kind": "Obsidian \u00b7 CROP-002 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/cargo-shorts/obsidian/CROP-002/01-transparent.webp",
    "thumbnail": "./img/products/cargo-shorts/obsidian/CROP-002/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cargo-shorts/obsidian/CROP-002/01-transparent.webp",
      "./img/products/cargo-shorts/obsidian/CROP-002/02-studio.webp",
      "./img/products/cargo-shorts/obsidian/CROP-002/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-092",
    "sku": "VIS-092",
    "cat": "clothing",
    "title": "QYX Cargo Shorts",
    "kind": "Obsidian \u00b7 VIS-092 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/cargo-shorts/obsidian/VIS-092/01-transparent.webp",
    "thumbnail": "./img/products/cargo-shorts/obsidian/VIS-092/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cargo-shorts/obsidian/VIS-092/01-transparent.webp",
      "./img/products/cargo-shorts/obsidian/VIS-092/02-studio.webp",
      "./img/products/cargo-shorts/obsidian/VIS-092/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-005",
    "sku": "VIS-005",
    "cat": "clothing",
    "title": "QYX Cargo Trouser",
    "kind": "Obsidian \u00b7 VIS-005 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/cargo-trouser/obsidian/VIS-005/01-transparent.webp",
    "thumbnail": "./img/products/cargo-trouser/obsidian/VIS-005/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cargo-trouser/obsidian/VIS-005/01-transparent.webp",
      "./img/products/cargo-trouser/obsidian/VIS-005/02-studio.webp",
      "./img/products/cargo-trouser/obsidian/VIS-005/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-086",
    "sku": "VIS-086",
    "cat": "clothing",
    "title": "QYX Cargo Trouser",
    "kind": "Obsidian \u00b7 VIS-086 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/cargo-trouser/obsidian/VIS-086/01-transparent.webp",
    "thumbnail": "./img/products/cargo-trouser/obsidian/VIS-086/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/cargo-trouser/obsidian/VIS-086/01-transparent.webp",
      "./img/products/cargo-trouser/obsidian/VIS-086/02-studio.webp",
      "./img/products/cargo-trouser/obsidian/VIS-086/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-025",
    "sku": "VIS-025",
    "cat": "shoes",
    "title": "QYX Chelsea Boot",
    "kind": "Obsidian \u00b7 VIS-025 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/chelsea-boot/obsidian/VIS-025/01-transparent.webp",
    "thumbnail": "./img/products/chelsea-boot/obsidian/VIS-025/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/chelsea-boot/obsidian/VIS-025/01-transparent.webp",
      "./img/products/chelsea-boot/obsidian/VIS-025/02-studio.webp",
      "./img/products/chelsea-boot/obsidian/VIS-025/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-009",
    "sku": "VIS-009",
    "cat": "clothing",
    "title": "QYX Collarless Quilted Jacket",
    "kind": "Graphite \u00b7 VIS-009 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/collarless-quilted-jacket/graphite/VIS-009/01-transparent.webp",
    "thumbnail": "./img/products/collarless-quilted-jacket/graphite/VIS-009/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/collarless-quilted-jacket/graphite/VIS-009/01-transparent.webp",
      "./img/products/collarless-quilted-jacket/graphite/VIS-009/02-studio.webp",
      "./img/products/collarless-quilted-jacket/graphite/VIS-009/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-075",
    "sku": "VIS-075",
    "cat": "clothing",
    "title": "QYX Collarless Quilted Jacket",
    "kind": "Graphite \u00b7 VIS-075 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/collarless-quilted-jacket/graphite/VIS-075/01-transparent.webp",
    "thumbnail": "./img/products/collarless-quilted-jacket/graphite/VIS-075/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/collarless-quilted-jacket/graphite/VIS-075/01-transparent.webp",
      "./img/products/collarless-quilted-jacket/graphite/VIS-075/02-studio.webp",
      "./img/products/collarless-quilted-jacket/graphite/VIS-075/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-027",
    "sku": "VIS-027",
    "cat": "bags",
    "title": "QYX Commuter Backpack",
    "kind": "Graphite \u00b7 VIS-027 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/commuter-backpack/graphite/VIS-027/01-transparent.webp",
    "thumbnail": "./img/products/commuter-backpack/graphite/VIS-027/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/commuter-backpack/graphite/VIS-027/01-transparent.webp",
      "./img/products/commuter-backpack/graphite/VIS-027/02-studio.webp",
      "./img/products/commuter-backpack/graphite/VIS-027/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-034",
    "sku": "VIS-034",
    "cat": "bags",
    "title": "QYX Compact Crossbody",
    "kind": "Champagne Black \u00b7 VIS-034 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/compact-crossbody/champagne-black/VIS-034/01-transparent.webp",
    "thumbnail": "./img/products/compact-crossbody/champagne-black/VIS-034/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/compact-crossbody/champagne-black/VIS-034/01-transparent.webp",
      "./img/products/compact-crossbody/champagne-black/VIS-034/02-studio.webp",
      "./img/products/compact-crossbody/champagne-black/VIS-034/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-020",
    "sku": "VIS-020",
    "cat": "shoes",
    "title": "QYX Contrast Sneaker",
    "kind": "Champagne Black \u00b7 VIS-020 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/contrast-sneaker/champagne-black/VIS-020/01-transparent.webp",
    "thumbnail": "./img/products/contrast-sneaker/champagne-black/VIS-020/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/contrast-sneaker/champagne-black/VIS-020/01-transparent.webp",
      "./img/products/contrast-sneaker/champagne-black/VIS-020/02-studio.webp",
      "./img/products/contrast-sneaker/champagne-black/VIS-020/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-036",
    "sku": "VIS-036",
    "cat": "bags",
    "title": "QYX Convertible Tote Pack",
    "kind": "Graphite \u00b7 VIS-036 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/convertible-tote-pack/graphite/VIS-036/01-transparent.webp",
    "thumbnail": "./img/products/convertible-tote-pack/graphite/VIS-036/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/convertible-tote-pack/graphite/VIS-036/01-transparent.webp",
      "./img/products/convertible-tote-pack/graphite/VIS-036/02-studio.webp",
      "./img/products/convertible-tote-pack/graphite/VIS-036/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-026",
    "sku": "VIS-026",
    "cat": "shoes",
    "title": "QYX Court Sneaker",
    "kind": "Obsidian Platinum \u00b7 VIS-026 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Platinum",
    "image": "./img/products/court-sneaker/obsidian-platinum/VIS-026/01-transparent.webp",
    "thumbnail": "./img/products/court-sneaker/obsidian-platinum/VIS-026/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/court-sneaker/obsidian-platinum/VIS-026/01-transparent.webp",
      "./img/products/court-sneaker/obsidian-platinum/VIS-026/02-studio.webp",
      "./img/products/court-sneaker/obsidian-platinum/VIS-026/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-070",
    "sku": "VIS-070",
    "cat": "clothing",
    "title": "QYX Crew Neck Sweatshirt",
    "kind": "Platinum \u00b7 VIS-070 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/crew-neck-sweatshirt/platinum/VIS-070/01-transparent.webp",
    "thumbnail": "./img/products/crew-neck-sweatshirt/platinum/VIS-070/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/crew-neck-sweatshirt/platinum/VIS-070/01-transparent.webp",
      "./img/products/crew-neck-sweatshirt/platinum/VIS-070/02-studio.webp",
      "./img/products/crew-neck-sweatshirt/platinum/VIS-070/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-016",
    "sku": "VIS-016",
    "cat": "clothing",
    "title": "QYX Drawstring Trouser",
    "kind": "Graphite \u00b7 VIS-016 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/drawstring-trouser/graphite/VIS-016/01-transparent.webp",
    "thumbnail": "./img/products/drawstring-trouser/graphite/VIS-016/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/drawstring-trouser/graphite/VIS-016/01-transparent.webp",
      "./img/products/drawstring-trouser/graphite/VIS-016/02-studio.webp",
      "./img/products/drawstring-trouser/graphite/VIS-016/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-095",
    "sku": "VIS-095",
    "cat": "clothing",
    "title": "QYX Drawstring Trouser",
    "kind": "Graphite \u00b7 VIS-095 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/drawstring-trouser/graphite/VIS-095/01-transparent.webp",
    "thumbnail": "./img/products/drawstring-trouser/graphite/VIS-095/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/drawstring-trouser/graphite/VIS-095/01-transparent.webp",
      "./img/products/drawstring-trouser/graphite/VIS-095/02-studio.webp",
      "./img/products/drawstring-trouser/graphite/VIS-095/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-028",
    "sku": "VIS-028",
    "cat": "bags",
    "title": "QYX Duffel Bag",
    "kind": "Champagne Black \u00b7 VIS-028 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/duffel-bag/champagne-black/VIS-028/01-transparent.webp",
    "thumbnail": "./img/products/duffel-bag/champagne-black/VIS-028/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/duffel-bag/champagne-black/VIS-028/01-transparent.webp",
      "./img/products/duffel-bag/champagne-black/VIS-028/02-studio.webp",
      "./img/products/duffel-bag/champagne-black/VIS-028/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-061",
    "sku": "VIS-061",
    "cat": "clothing",
    "title": "QYX Expedition Look",
    "kind": "Platinum Black \u00b7 VIS-061 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/expedition-look/platinum-black/VIS-061/01-transparent.webp",
    "thumbnail": "./img/products/expedition-look/platinum-black/VIS-061/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/expedition-look/platinum-black/VIS-061/01-transparent.webp",
      "./img/products/expedition-look/platinum-black/VIS-061/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-042",
    "sku": "VIS-042",
    "cat": "caps",
    "title": "QYX Fingerless Gloves",
    "kind": "Graphite \u00b7 VIS-042 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/fingerless-gloves/graphite/VIS-042/01-transparent.webp",
    "thumbnail": "./img/products/fingerless-gloves/graphite/VIS-042/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/fingerless-gloves/graphite/VIS-042/01-transparent.webp",
      "./img/products/fingerless-gloves/graphite/VIS-042/02-studio.webp",
      "./img/products/fingerless-gloves/graphite/VIS-042/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-039",
    "sku": "VIS-039",
    "cat": "caps",
    "title": "QYX Full Finger Gloves",
    "kind": "Obsidian \u00b7 VIS-039 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/full-finger-gloves/obsidian/VIS-039/01-transparent.webp",
    "thumbnail": "./img/products/full-finger-gloves/obsidian/VIS-039/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/full-finger-gloves/obsidian/VIS-039/01-transparent.webp",
      "./img/products/full-finger-gloves/obsidian/VIS-039/02-studio.webp",
      "./img/products/full-finger-gloves/obsidian/VIS-039/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-040",
    "sku": "VIS-040",
    "cat": "caps",
    "title": "QYX Full Finger Gloves",
    "kind": "Platinum \u00b7 VIS-040 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/full-finger-gloves/platinum/VIS-040/01-transparent.webp",
    "thumbnail": "./img/products/full-finger-gloves/platinum/VIS-040/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/full-finger-gloves/platinum/VIS-040/01-transparent.webp",
      "./img/products/full-finger-gloves/platinum/VIS-040/02-studio.webp",
      "./img/products/full-finger-gloves/platinum/VIS-040/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-045",
    "sku": "VIS-045",
    "cat": "caps",
    "title": "QYX Gaiter Gloves Set",
    "kind": "Obsidian Champagne \u00b7 VIS-045 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/gaiter-gloves-set/obsidian-champagne/VIS-045/01-transparent.webp",
    "thumbnail": "./img/products/gaiter-gloves-set/obsidian-champagne/VIS-045/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/gaiter-gloves-set/obsidian-champagne/VIS-045/01-transparent.webp",
      "./img/products/gaiter-gloves-set/obsidian-champagne/VIS-045/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-041",
    "sku": "VIS-041",
    "cat": "caps",
    "title": "QYX Gaiter Gloves Set",
    "kind": "Platinum \u00b7 VIS-041 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/gaiter-gloves-set/platinum/VIS-041/01-transparent.webp",
    "thumbnail": "./img/products/gaiter-gloves-set/platinum/VIS-041/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/gaiter-gloves-set/platinum/VIS-041/01-transparent.webp",
      "./img/products/gaiter-gloves-set/platinum/VIS-041/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-054",
    "sku": "VIS-054",
    "cat": "clothing",
    "title": "QYX Hooded Anorak",
    "kind": "Champagne Black \u00b7 VIS-054 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/hooded-anorak/champagne-black/VIS-054/01-transparent.webp",
    "thumbnail": "./img/products/hooded-anorak/champagne-black/VIS-054/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hooded-anorak/champagne-black/VIS-054/01-transparent.webp",
      "./img/products/hooded-anorak/champagne-black/VIS-054/02-studio.webp",
      "./img/products/hooded-anorak/champagne-black/VIS-054/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "crop-007",
    "sku": "CROP-007",
    "cat": "clothing",
    "title": "QYX Hooded Anorak",
    "kind": "Platinum Black \u00b7 CROP-007 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/hooded-anorak/platinum-black/CROP-007/01-transparent.webp",
    "thumbnail": "./img/products/hooded-anorak/platinum-black/CROP-007/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hooded-anorak/platinum-black/CROP-007/01-transparent.webp",
      "./img/products/hooded-anorak/platinum-black/CROP-007/02-studio.webp",
      "./img/products/hooded-anorak/platinum-black/CROP-007/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-083",
    "sku": "VIS-083",
    "cat": "clothing",
    "title": "QYX Hooded Base Layer",
    "kind": "Obsidian \u00b7 VIS-083 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/hooded-base-layer/obsidian/VIS-083/01-transparent.webp",
    "thumbnail": "./img/products/hooded-base-layer/obsidian/VIS-083/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hooded-base-layer/obsidian/VIS-083/01-transparent.webp",
      "./img/products/hooded-base-layer/obsidian/VIS-083/02-studio.webp",
      "./img/products/hooded-base-layer/obsidian/VIS-083/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-056",
    "sku": "VIS-056",
    "cat": "clothing",
    "title": "QYX Hoodie Cargo Look",
    "kind": "Obsidian \u00b7 VIS-056 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/hoodie-cargo-look/obsidian/VIS-056/01-transparent.webp",
    "thumbnail": "./img/products/hoodie-cargo-look/obsidian/VIS-056/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hoodie-cargo-look/obsidian/VIS-056/01-transparent.webp",
      "./img/products/hoodie-cargo-look/obsidian/VIS-056/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-066",
    "sku": "VIS-066",
    "cat": "clothing",
    "title": "QYX Hoodie Jogger Set",
    "kind": "Obsidian \u00b7 VIS-066 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/hoodie-jogger-set/obsidian/VIS-066/01-transparent.webp",
    "thumbnail": "./img/products/hoodie-jogger-set/obsidian/VIS-066/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hoodie-jogger-set/obsidian/VIS-066/01-transparent.webp",
      "./img/products/hoodie-jogger-set/obsidian/VIS-066/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-006",
    "sku": "VIS-006",
    "cat": "clothing",
    "title": "QYX Hybrid Quilted Jacket",
    "kind": "Obsidian \u00b7 VIS-006 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/hybrid-quilted-jacket/obsidian/VIS-006/01-transparent.webp",
    "thumbnail": "./img/products/hybrid-quilted-jacket/obsidian/VIS-006/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-006/01-transparent.webp",
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-006/02-studio.webp",
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-006/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-069",
    "sku": "VIS-069",
    "cat": "clothing",
    "title": "QYX Hybrid Quilted Jacket",
    "kind": "Obsidian \u00b7 VIS-069 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/hybrid-quilted-jacket/obsidian/VIS-069/01-transparent.webp",
    "thumbnail": "./img/products/hybrid-quilted-jacket/obsidian/VIS-069/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-069/01-transparent.webp",
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-069/02-studio.webp",
      "./img/products/hybrid-quilted-jacket/obsidian/VIS-069/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-024",
    "sku": "VIS-024",
    "cat": "shoes",
    "title": "QYX Hybrid Trail Shoe",
    "kind": "Graphite Platinum \u00b7 VIS-024 \u00b7 Sizes and availability not supplied",
    "color": "Graphite Platinum",
    "image": "./img/products/hybrid-trail-shoe/graphite-platinum/VIS-024/01-transparent.webp",
    "thumbnail": "./img/products/hybrid-trail-shoe/graphite-platinum/VIS-024/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/hybrid-trail-shoe/graphite-platinum/VIS-024/01-transparent.webp",
      "./img/products/hybrid-trail-shoe/graphite-platinum/VIS-024/02-studio.webp",
      "./img/products/hybrid-trail-shoe/graphite-platinum/VIS-024/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-021",
    "sku": "VIS-021",
    "cat": "shoes",
    "title": "QYX Lace Up Boot",
    "kind": "Obsidian \u00b7 VIS-021 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/lace-up-boot/obsidian/VIS-021/01-transparent.webp",
    "thumbnail": "./img/products/lace-up-boot/obsidian/VIS-021/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/lace-up-boot/obsidian/VIS-021/01-transparent.webp",
      "./img/products/lace-up-boot/obsidian/VIS-021/02-studio.webp",
      "./img/products/lace-up-boot/obsidian/VIS-021/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-022",
    "sku": "VIS-022",
    "cat": "shoes",
    "title": "QYX Lace Up Boot",
    "kind": "Platinum Black \u00b7 VIS-022 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/lace-up-boot/platinum-black/VIS-022/01-transparent.webp",
    "thumbnail": "./img/products/lace-up-boot/platinum-black/VIS-022/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/lace-up-boot/platinum-black/VIS-022/01-transparent.webp",
      "./img/products/lace-up-boot/platinum-black/VIS-022/02-studio.webp",
      "./img/products/lace-up-boot/platinum-black/VIS-022/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-001",
    "sku": "CROP-001",
    "cat": "clothing",
    "title": "QYX Layered Blazer",
    "kind": "Graphite \u00b7 CROP-001 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/layered-blazer/graphite/CROP-001/01-transparent.webp",
    "thumbnail": "./img/products/layered-blazer/graphite/CROP-001/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/layered-blazer/graphite/CROP-001/01-transparent.webp",
      "./img/products/layered-blazer/graphite/CROP-001/02-studio.webp",
      "./img/products/layered-blazer/graphite/CROP-001/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-003",
    "sku": "CROP-003",
    "cat": "clothing",
    "title": "QYX Layered Hooded Jacket",
    "kind": "Platinum Black \u00b7 CROP-003 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/layered-hooded-jacket/platinum-black/CROP-003/01-transparent.webp",
    "thumbnail": "./img/products/layered-hooded-jacket/platinum-black/CROP-003/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/layered-hooded-jacket/platinum-black/CROP-003/01-transparent.webp",
      "./img/products/layered-hooded-jacket/platinum-black/CROP-003/02-studio.webp",
      "./img/products/layered-hooded-jacket/platinum-black/CROP-003/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-078",
    "sku": "VIS-078",
    "cat": "clothing",
    "title": "QYX Long Sleeve Base Layer",
    "kind": "Graphite \u00b7 VIS-078 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/long-sleeve-base-layer/graphite/VIS-078/01-transparent.webp",
    "thumbnail": "./img/products/long-sleeve-base-layer/graphite/VIS-078/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/long-sleeve-base-layer/graphite/VIS-078/01-transparent.webp",
      "./img/products/long-sleeve-base-layer/graphite/VIS-078/02-studio.webp",
      "./img/products/long-sleeve-base-layer/graphite/VIS-078/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-013",
    "sku": "VIS-013",
    "cat": "clothing",
    "title": "QYX Long Sleeve Base Layer",
    "kind": "Obsidian Champagne \u00b7 VIS-013 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-013/01-transparent.webp",
    "thumbnail": "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-013/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-013/01-transparent.webp",
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-013/02-studio.webp",
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-013/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-085",
    "sku": "VIS-085",
    "cat": "clothing",
    "title": "QYX Long Sleeve Base Layer",
    "kind": "Obsidian Champagne \u00b7 VIS-085 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-085/01-transparent.webp",
    "thumbnail": "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-085/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-085/01-transparent.webp",
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-085/02-studio.webp",
      "./img/products/long-sleeve-base-layer/obsidian-champagne/VIS-085/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-031",
    "sku": "VIS-031",
    "cat": "bags",
    "title": "QYX Messenger Bag",
    "kind": "Graphite \u00b7 VIS-031 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/messenger-bag/graphite/VIS-031/01-transparent.webp",
    "thumbnail": "./img/products/messenger-bag/graphite/VIS-031/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/messenger-bag/graphite/VIS-031/01-transparent.webp",
      "./img/products/messenger-bag/graphite/VIS-031/02-studio.webp",
      "./img/products/messenger-bag/graphite/VIS-031/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-081",
    "sku": "VIS-081",
    "cat": "clothing",
    "title": "QYX Mock Neck Base Layer",
    "kind": "Graphite \u00b7 VIS-081 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/mock-neck-base-layer/graphite/VIS-081/01-transparent.webp",
    "thumbnail": "./img/products/mock-neck-base-layer/graphite/VIS-081/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/mock-neck-base-layer/graphite/VIS-081/01-transparent.webp",
      "./img/products/mock-neck-base-layer/graphite/VIS-081/02-studio.webp",
      "./img/products/mock-neck-base-layer/graphite/VIS-081/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-071",
    "sku": "VIS-071",
    "cat": "clothing",
    "title": "QYX Mock Neck Knit",
    "kind": "Graphite \u00b7 VIS-071 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/mock-neck-knit/graphite/VIS-071/01-transparent.webp",
    "thumbnail": "./img/products/mock-neck-knit/graphite/VIS-071/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/mock-neck-knit/graphite/VIS-071/01-transparent.webp",
      "./img/products/mock-neck-knit/graphite/VIS-071/02-studio.webp",
      "./img/products/mock-neck-knit/graphite/VIS-071/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-053",
    "sku": "VIS-053",
    "cat": "caps",
    "title": "QYX Neck Gaiter",
    "kind": "Obsidian Champagne \u00b7 VIS-053 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/neck-gaiter/obsidian-champagne/VIS-053/01-transparent.webp",
    "thumbnail": "./img/products/neck-gaiter/obsidian-champagne/VIS-053/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/neck-gaiter/obsidian-champagne/VIS-053/01-transparent.webp",
      "./img/products/neck-gaiter/obsidian-champagne/VIS-053/02-studio.webp",
      "./img/products/neck-gaiter/obsidian-champagne/VIS-053/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-008",
    "sku": "CROP-008",
    "cat": "caps",
    "title": "QYX Neck Gaiter",
    "kind": "Platinum \u00b7 CROP-008 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/neck-gaiter/platinum/CROP-008/01-transparent.webp",
    "thumbnail": "./img/products/neck-gaiter/platinum/CROP-008/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/neck-gaiter/platinum/CROP-008/01-transparent.webp",
      "./img/products/neck-gaiter/platinum/CROP-008/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-052",
    "sku": "VIS-052",
    "cat": "caps",
    "title": "QYX Neck Gaiter",
    "kind": "Platinum \u00b7 VIS-052 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/neck-gaiter/platinum/VIS-052/01-transparent.webp",
    "thumbnail": "./img/products/neck-gaiter/platinum/VIS-052/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/neck-gaiter/platinum/VIS-052/01-transparent.webp",
      "./img/products/neck-gaiter/platinum/VIS-052/02-studio.webp",
      "./img/products/neck-gaiter/platinum/VIS-052/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-065",
    "sku": "VIS-065",
    "cat": "clothing",
    "title": "QYX Parka Winter Look",
    "kind": "Obsidian \u00b7 VIS-065 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/parka-winter-look/obsidian/VIS-065/01-transparent.webp",
    "thumbnail": "./img/products/parka-winter-look/obsidian/VIS-065/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/parka-winter-look/obsidian/VIS-065/01-transparent.webp",
      "./img/products/parka-winter-look/obsidian/VIS-065/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-006",
    "sku": "CROP-006",
    "cat": "clothing",
    "title": "QYX Polo",
    "kind": "Champagne \u00b7 CROP-006 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/polo/champagne/CROP-006/01-transparent.webp",
    "thumbnail": "./img/products/polo/champagne/CROP-006/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo/champagne/CROP-006/01-transparent.webp",
      "./img/products/polo/champagne/CROP-006/02-studio.webp",
      "./img/products/polo/champagne/CROP-006/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-055",
    "sku": "VIS-055",
    "cat": "clothing",
    "title": "QYX Polo",
    "kind": "Champagne \u00b7 VIS-055 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/polo/champagne/VIS-055/01-transparent.webp",
    "thumbnail": "./img/products/polo/champagne/VIS-055/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo/champagne/VIS-055/01-transparent.webp",
      "./img/products/polo/champagne/VIS-055/02-studio.webp",
      "./img/products/polo/champagne/VIS-055/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-011",
    "sku": "VIS-011",
    "cat": "clothing",
    "title": "QYX Polo",
    "kind": "Obsidian \u00b7 VIS-011 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/polo/obsidian/VIS-011/01-transparent.webp",
    "thumbnail": "./img/products/polo/obsidian/VIS-011/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo/obsidian/VIS-011/01-transparent.webp",
      "./img/products/polo/obsidian/VIS-011/02-studio.webp",
      "./img/products/polo/obsidian/VIS-011/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-079",
    "sku": "VIS-079",
    "cat": "clothing",
    "title": "QYX Polo",
    "kind": "Obsidian \u00b7 VIS-079 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/polo/obsidian/VIS-079/01-transparent.webp",
    "thumbnail": "./img/products/polo/obsidian/VIS-079/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo/obsidian/VIS-079/01-transparent.webp",
      "./img/products/polo/obsidian/VIS-079/02-studio.webp",
      "./img/products/polo/obsidian/VIS-079/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-062",
    "sku": "VIS-062",
    "cat": "clothing",
    "title": "QYX Polo Transit Look",
    "kind": "Champagne Black \u00b7 VIS-062 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/polo-transit-look/champagne-black/VIS-062/01-transparent.webp",
    "thumbnail": "./img/products/polo-transit-look/champagne-black/VIS-062/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo-transit-look/champagne-black/VIS-062/01-transparent.webp",
      "./img/products/polo-transit-look/champagne-black/VIS-062/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-082",
    "sku": "VIS-082",
    "cat": "clothing",
    "title": "QYX Polo Trouser Set",
    "kind": "Champagne Black \u00b7 VIS-082 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/polo-trouser-set/champagne-black/VIS-082/01-transparent.webp",
    "thumbnail": "./img/products/polo-trouser-set/champagne-black/VIS-082/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/polo-trouser-set/champagne-black/VIS-082/01-transparent.webp",
      "./img/products/polo-trouser-set/champagne-black/VIS-082/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-002",
    "sku": "VIS-002",
    "cat": "clothing",
    "title": "QYX Quarter Zip Base Layer",
    "kind": "Platinum \u00b7 VIS-002 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/quarter-zip-base-layer/platinum/VIS-002/01-transparent.webp",
    "thumbnail": "./img/products/quarter-zip-base-layer/platinum/VIS-002/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quarter-zip-base-layer/platinum/VIS-002/01-transparent.webp",
      "./img/products/quarter-zip-base-layer/platinum/VIS-002/02-studio.webp",
      "./img/products/quarter-zip-base-layer/platinum/VIS-002/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-080",
    "sku": "VIS-080",
    "cat": "clothing",
    "title": "QYX Quarter Zip Base Layer",
    "kind": "Platinum \u00b7 VIS-080 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/quarter-zip-base-layer/platinum/VIS-080/01-transparent.webp",
    "thumbnail": "./img/products/quarter-zip-base-layer/platinum/VIS-080/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quarter-zip-base-layer/platinum/VIS-080/01-transparent.webp",
      "./img/products/quarter-zip-base-layer/platinum/VIS-080/02-studio.webp",
      "./img/products/quarter-zip-base-layer/platinum/VIS-080/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-067",
    "sku": "VIS-067",
    "cat": "clothing",
    "title": "QYX Quarter Zip Jogger Set",
    "kind": "Graphite \u00b7 VIS-067 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/quarter-zip-jogger-set/graphite/VIS-067/01-transparent.webp",
    "thumbnail": "./img/products/quarter-zip-jogger-set/graphite/VIS-067/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quarter-zip-jogger-set/graphite/VIS-067/01-transparent.webp",
      "./img/products/quarter-zip-jogger-set/graphite/VIS-067/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-015",
    "sku": "VIS-015",
    "cat": "clothing",
    "title": "QYX Quarter Zip Knit",
    "kind": "Graphite \u00b7 VIS-015 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/quarter-zip-knit/graphite/VIS-015/01-transparent.webp",
    "thumbnail": "./img/products/quarter-zip-knit/graphite/VIS-015/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quarter-zip-knit/graphite/VIS-015/01-transparent.webp",
      "./img/products/quarter-zip-knit/graphite/VIS-015/02-studio.webp",
      "./img/products/quarter-zip-knit/graphite/VIS-015/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-060",
    "sku": "VIS-060",
    "cat": "clothing",
    "title": "QYX Quarter Zip Shorts Look",
    "kind": "Obsidian \u00b7 VIS-060 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/quarter-zip-shorts-look/obsidian/VIS-060/01-transparent.webp",
    "thumbnail": "./img/products/quarter-zip-shorts-look/obsidian/VIS-060/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quarter-zip-shorts-look/obsidian/VIS-060/01-transparent.webp",
      "./img/products/quarter-zip-shorts-look/obsidian/VIS-060/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-003",
    "sku": "VIS-003",
    "cat": "clothing",
    "title": "QYX Quilted Vest",
    "kind": "Champagne \u00b7 VIS-003 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/quilted-vest/champagne/VIS-003/01-transparent.webp",
    "thumbnail": "./img/products/quilted-vest/champagne/VIS-003/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quilted-vest/champagne/VIS-003/01-transparent.webp",
      "./img/products/quilted-vest/champagne/VIS-003/02-studio.webp",
      "./img/products/quilted-vest/champagne/VIS-003/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-068",
    "sku": "VIS-068",
    "cat": "clothing",
    "title": "QYX Quilted Vest",
    "kind": "Champagne \u00b7 VIS-068 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/quilted-vest/champagne/VIS-068/01-transparent.webp",
    "thumbnail": "./img/products/quilted-vest/champagne/VIS-068/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/quilted-vest/champagne/VIS-068/01-transparent.webp",
      "./img/products/quilted-vest/champagne/VIS-068/02-studio.webp",
      "./img/products/quilted-vest/champagne/VIS-068/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-029",
    "sku": "VIS-029",
    "cat": "bags",
    "title": "QYX Rolltop Backpack",
    "kind": "Graphite \u00b7 VIS-029 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/rolltop-backpack/graphite/VIS-029/01-transparent.webp",
    "thumbnail": "./img/products/rolltop-backpack/graphite/VIS-029/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/rolltop-backpack/graphite/VIS-029/01-transparent.webp",
      "./img/products/rolltop-backpack/graphite/VIS-029/02-studio.webp",
      "./img/products/rolltop-backpack/graphite/VIS-029/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "crop-004",
    "sku": "CROP-004",
    "cat": "bags",
    "title": "QYX Rolltop Backpack",
    "kind": "Obsidian \u00b7 CROP-004 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/rolltop-backpack/obsidian/CROP-004/01-transparent.webp",
    "thumbnail": "./img/products/rolltop-backpack/obsidian/CROP-004/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/rolltop-backpack/obsidian/CROP-004/01-transparent.webp",
      "./img/products/rolltop-backpack/obsidian/CROP-004/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-017",
    "sku": "VIS-017",
    "cat": "clothing",
    "title": "QYX Short Sleeve Base Layer",
    "kind": "Obsidian \u00b7 VIS-017 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/short-sleeve-base-layer/obsidian/VIS-017/01-transparent.webp",
    "thumbnail": "./img/products/short-sleeve-base-layer/obsidian/VIS-017/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/short-sleeve-base-layer/obsidian/VIS-017/01-transparent.webp",
      "./img/products/short-sleeve-base-layer/obsidian/VIS-017/02-studio.webp",
      "./img/products/short-sleeve-base-layer/obsidian/VIS-017/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-076",
    "sku": "VIS-076",
    "cat": "clothing",
    "title": "QYX Short Sleeve Base Layer",
    "kind": "Obsidian \u00b7 VIS-076 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/short-sleeve-base-layer/obsidian/VIS-076/01-transparent.webp",
    "thumbnail": "./img/products/short-sleeve-base-layer/obsidian/VIS-076/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/short-sleeve-base-layer/obsidian/VIS-076/01-transparent.webp",
      "./img/products/short-sleeve-base-layer/obsidian/VIS-076/02-studio.webp",
      "./img/products/short-sleeve-base-layer/obsidian/VIS-076/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-014",
    "sku": "VIS-014",
    "cat": "clothing",
    "title": "QYX Sleeveless Base Layer",
    "kind": "Champagne \u00b7 VIS-014 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/sleeveless-base-layer/champagne/VIS-014/01-transparent.webp",
    "thumbnail": "./img/products/sleeveless-base-layer/champagne/VIS-014/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/sleeveless-base-layer/champagne/VIS-014/01-transparent.webp",
      "./img/products/sleeveless-base-layer/champagne/VIS-014/02-studio.webp",
      "./img/products/sleeveless-base-layer/champagne/VIS-014/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-077",
    "sku": "VIS-077",
    "cat": "clothing",
    "title": "QYX Sleeveless Base Layer",
    "kind": "Champagne \u00b7 VIS-077 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/sleeveless-base-layer/champagne/VIS-077/01-transparent.webp",
    "thumbnail": "./img/products/sleeveless-base-layer/champagne/VIS-077/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/sleeveless-base-layer/champagne/VIS-077/01-transparent.webp",
      "./img/products/sleeveless-base-layer/champagne/VIS-077/02-studio.webp",
      "./img/products/sleeveless-base-layer/champagne/VIS-077/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-084",
    "sku": "VIS-084",
    "cat": "clothing",
    "title": "QYX Sleeveless Mock Neck",
    "kind": "Platinum \u00b7 VIS-084 \u00b7 Sizes and availability not supplied",
    "color": "Platinum",
    "image": "./img/products/sleeveless-mock-neck/platinum/VIS-084/01-transparent.webp",
    "thumbnail": "./img/products/sleeveless-mock-neck/platinum/VIS-084/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/sleeveless-mock-neck/platinum/VIS-084/01-transparent.webp",
      "./img/products/sleeveless-mock-neck/platinum/VIS-084/02-studio.webp",
      "./img/products/sleeveless-mock-neck/platinum/VIS-084/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-030",
    "sku": "VIS-030",
    "cat": "bags",
    "title": "QYX Sling Bag",
    "kind": "Graphite \u00b7 VIS-030 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/sling-bag/graphite/VIS-030/01-transparent.webp",
    "thumbnail": "./img/products/sling-bag/graphite/VIS-030/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/sling-bag/graphite/VIS-030/01-transparent.webp",
      "./img/products/sling-bag/graphite/VIS-030/02-studio.webp",
      "./img/products/sling-bag/graphite/VIS-030/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-023",
    "sku": "VIS-023",
    "cat": "shoes",
    "title": "QYX Slip On Sneaker",
    "kind": "Obsidian \u00b7 VIS-023 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/slip-on-sneaker/obsidian/VIS-023/01-transparent.webp",
    "thumbnail": "./img/products/slip-on-sneaker/obsidian/VIS-023/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/slip-on-sneaker/obsidian/VIS-023/01-transparent.webp",
      "./img/products/slip-on-sneaker/obsidian/VIS-023/02-studio.webp",
      "./img/products/slip-on-sneaker/obsidian/VIS-023/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-010",
    "sku": "VIS-010",
    "cat": "clothing",
    "title": "QYX Stand Collar Zip Jacket",
    "kind": "Obsidian \u00b7 VIS-010 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/stand-collar-zip-jacket/obsidian/VIS-010/01-transparent.webp",
    "thumbnail": "./img/products/stand-collar-zip-jacket/obsidian/VIS-010/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-010/01-transparent.webp",
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-010/02-studio.webp",
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-010/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-072",
    "sku": "VIS-072",
    "cat": "clothing",
    "title": "QYX Stand Collar Zip Jacket",
    "kind": "Obsidian \u00b7 VIS-072 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/stand-collar-zip-jacket/obsidian/VIS-072/01-transparent.webp",
    "thumbnail": "./img/products/stand-collar-zip-jacket/obsidian/VIS-072/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-072/01-transparent.webp",
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-072/02-studio.webp",
      "./img/products/stand-collar-zip-jacket/obsidian/VIS-072/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-012",
    "sku": "VIS-012",
    "cat": "clothing",
    "title": "QYX Straight Trouser",
    "kind": "Graphite \u00b7 VIS-012 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/straight-trouser/graphite/VIS-012/01-transparent.webp",
    "thumbnail": "./img/products/straight-trouser/graphite/VIS-012/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/straight-trouser/graphite/VIS-012/01-transparent.webp",
      "./img/products/straight-trouser/graphite/VIS-012/02-studio.webp",
      "./img/products/straight-trouser/graphite/VIS-012/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-087",
    "sku": "VIS-087",
    "cat": "clothing",
    "title": "QYX Straight Trouser",
    "kind": "Graphite \u00b7 VIS-087 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/straight-trouser/graphite/VIS-087/01-transparent.webp",
    "thumbnail": "./img/products/straight-trouser/graphite/VIS-087/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/straight-trouser/graphite/VIS-087/01-transparent.webp",
      "./img/products/straight-trouser/graphite/VIS-087/02-studio.webp",
      "./img/products/straight-trouser/graphite/VIS-087/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-032",
    "sku": "VIS-032",
    "cat": "bags",
    "title": "QYX Structured Tote",
    "kind": "Obsidian \u00b7 VIS-032 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/structured-tote/obsidian/VIS-032/01-transparent.webp",
    "thumbnail": "./img/products/structured-tote/obsidian/VIS-032/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/structured-tote/obsidian/VIS-032/01-transparent.webp",
      "./img/products/structured-tote/obsidian/VIS-032/02-studio.webp",
      "./img/products/structured-tote/obsidian/VIS-032/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-008",
    "sku": "VIS-008",
    "cat": "clothing",
    "title": "QYX Tapered Trouser",
    "kind": "Obsidian \u00b7 VIS-008 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/tapered-trouser/obsidian/VIS-008/01-transparent.webp",
    "thumbnail": "./img/products/tapered-trouser/obsidian/VIS-008/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/tapered-trouser/obsidian/VIS-008/01-transparent.webp",
      "./img/products/tapered-trouser/obsidian/VIS-008/02-studio.webp",
      "./img/products/tapered-trouser/obsidian/VIS-008/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-094",
    "sku": "VIS-094",
    "cat": "clothing",
    "title": "QYX Tapered Trouser",
    "kind": "Obsidian \u00b7 VIS-094 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/tapered-trouser/obsidian/VIS-094/01-transparent.webp",
    "thumbnail": "./img/products/tapered-trouser/obsidian/VIS-094/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/tapered-trouser/obsidian/VIS-094/01-transparent.webp",
      "./img/products/tapered-trouser/obsidian/VIS-094/02-studio.webp",
      "./img/products/tapered-trouser/obsidian/VIS-094/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-018",
    "sku": "VIS-018",
    "cat": "clothing",
    "title": "QYX Track Jacket",
    "kind": "Champagne \u00b7 VIS-018 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/track-jacket/champagne/VIS-018/01-transparent.webp",
    "thumbnail": "./img/products/track-jacket/champagne/VIS-018/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/track-jacket/champagne/VIS-018/01-transparent.webp",
      "./img/products/track-jacket/champagne/VIS-018/02-studio.webp",
      "./img/products/track-jacket/champagne/VIS-018/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "crop-011",
    "sku": "CROP-011",
    "cat": "clothing",
    "title": "QYX Track Jacket Layered",
    "kind": "Champagne Black \u00b7 CROP-011 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/track-jacket-layered/champagne-black/CROP-011/01-transparent.webp",
    "thumbnail": "./img/products/track-jacket-layered/champagne-black/CROP-011/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/track-jacket-layered/champagne-black/CROP-011/01-transparent.webp",
      "./img/products/track-jacket-layered/champagne-black/CROP-011/02-studio.webp",
      "./img/products/track-jacket-layered/champagne-black/CROP-011/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-074",
    "sku": "VIS-074",
    "cat": "clothing",
    "title": "QYX Track Jacket Trouser Set",
    "kind": "Champagne \u00b7 VIS-074 \u00b7 Sizes and availability not supplied",
    "color": "Champagne",
    "image": "./img/products/track-jacket-trouser-set/champagne/VIS-074/01-transparent.webp",
    "thumbnail": "./img/products/track-jacket-trouser-set/champagne/VIS-074/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/track-jacket-trouser-set/champagne/VIS-074/01-transparent.webp",
      "./img/products/track-jacket-trouser-set/champagne/VIS-074/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-058",
    "sku": "VIS-058",
    "cat": "clothing",
    "title": "QYX Track Travel Look",
    "kind": "Champagne Black \u00b7 VIS-058 \u00b7 Sizes and availability not supplied",
    "color": "Champagne Black",
    "image": "./img/products/track-travel-look/champagne-black/VIS-058/01-transparent.webp",
    "thumbnail": "./img/products/track-travel-look/champagne-black/VIS-058/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/track-travel-look/champagne-black/VIS-058/01-transparent.webp",
      "./img/products/track-travel-look/champagne-black/VIS-058/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-019",
    "sku": "VIS-019",
    "cat": "shoes",
    "title": "QYX Trail Low Sneaker",
    "kind": "Graphite \u00b7 VIS-019 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/trail-low-sneaker/graphite/VIS-019/01-transparent.webp",
    "thumbnail": "./img/products/trail-low-sneaker/graphite/VIS-019/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/trail-low-sneaker/graphite/VIS-019/01-transparent.webp",
      "./img/products/trail-low-sneaker/graphite/VIS-019/02-studio.webp",
      "./img/products/trail-low-sneaker/graphite/VIS-019/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-035",
    "sku": "VIS-035",
    "cat": "bags",
    "title": "QYX Utility Backpack",
    "kind": "Graphite \u00b7 VIS-035 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/utility-backpack/graphite/VIS-035/01-transparent.webp",
    "thumbnail": "./img/products/utility-backpack/graphite/VIS-035/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/utility-backpack/graphite/VIS-035/01-transparent.webp",
      "./img/products/utility-backpack/graphite/VIS-035/02-studio.webp",
      "./img/products/utility-backpack/graphite/VIS-035/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-059",
    "sku": "VIS-059",
    "cat": "clothing",
    "title": "QYX Vest Utility Look",
    "kind": "Platinum Black \u00b7 VIS-059 \u00b7 Sizes and availability not supplied",
    "color": "Platinum Black",
    "image": "./img/products/vest-utility-look/platinum-black/VIS-059/01-transparent.webp",
    "thumbnail": "./img/products/vest-utility-look/platinum-black/VIS-059/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/vest-utility-look/platinum-black/VIS-059/01-transparent.webp",
      "./img/products/vest-utility-look/platinum-black/VIS-059/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-033",
    "sku": "VIS-033",
    "cat": "bags",
    "title": "QYX Waist Bag",
    "kind": "Graphite \u00b7 VIS-033 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/waist-bag/graphite/VIS-033/01-transparent.webp",
    "thumbnail": "./img/products/waist-bag/graphite/VIS-033/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/waist-bag/graphite/VIS-033/01-transparent.webp",
      "./img/products/waist-bag/graphite/VIS-033/02-studio.webp",
      "./img/products/waist-bag/graphite/VIS-033/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-009",
    "sku": "CROP-009",
    "cat": "bags",
    "title": "QYX Waist Bag",
    "kind": "Obsidian \u00b7 CROP-009 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/waist-bag/obsidian/CROP-009/01-transparent.webp",
    "thumbnail": "./img/products/waist-bag/obsidian/CROP-009/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/waist-bag/obsidian/CROP-009/01-transparent.webp",
      "./img/products/waist-bag/obsidian/CROP-009/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-010",
    "sku": "CROP-010",
    "cat": "caps",
    "title": "QYX Webbing Belt",
    "kind": "Graphite \u00b7 CROP-010 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/webbing-belt/graphite/CROP-010/01-transparent.webp",
    "thumbnail": "./img/products/webbing-belt/graphite/CROP-010/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/webbing-belt/graphite/CROP-010/01-transparent.webp",
      "./img/products/webbing-belt/graphite/CROP-010/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-051",
    "sku": "VIS-051",
    "cat": "caps",
    "title": "QYX Webbing Belt",
    "kind": "Graphite \u00b7 VIS-051 \u00b7 Sizes and availability not supplied",
    "color": "Graphite",
    "image": "./img/products/webbing-belt/graphite/VIS-051/01-transparent.webp",
    "thumbnail": "./img/products/webbing-belt/graphite/VIS-051/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/webbing-belt/graphite/VIS-051/01-transparent.webp",
      "./img/products/webbing-belt/graphite/VIS-051/02-studio.webp",
      "./img/products/webbing-belt/graphite/VIS-051/04-visible-detail.webp"
    ],
    "featured": true
  },
  {
    "id": "vis-050",
    "sku": "VIS-050",
    "cat": "caps",
    "title": "QYX Webbing Belt",
    "kind": "Obsidian Champagne \u00b7 VIS-050 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian Champagne",
    "image": "./img/products/webbing-belt/obsidian-champagne/VIS-050/01-transparent.webp",
    "thumbnail": "./img/products/webbing-belt/obsidian-champagne/VIS-050/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/webbing-belt/obsidian-champagne/VIS-050/01-transparent.webp",
      "./img/products/webbing-belt/obsidian-champagne/VIS-050/02-studio.webp",
      "./img/products/webbing-belt/obsidian-champagne/VIS-050/04-visible-detail.webp"
    ],
    "featured": false
  },
  {
    "id": "crop-005",
    "sku": "CROP-005",
    "cat": "caps",
    "title": "QYX Wristwatch",
    "kind": "Obsidian \u00b7 CROP-005 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/wristwatch/obsidian/CROP-005/01-transparent.webp",
    "thumbnail": "./img/products/wristwatch/obsidian/CROP-005/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/wristwatch/obsidian/CROP-005/01-transparent.webp",
      "./img/products/wristwatch/obsidian/CROP-005/02-studio.webp"
    ],
    "featured": false
  },
  {
    "id": "vis-001",
    "sku": "VIS-001",
    "cat": "clothing",
    "title": "QYX Zip Hoodie",
    "kind": "Obsidian \u00b7 VIS-001 \u00b7 Sizes and availability not supplied",
    "color": "Obsidian",
    "image": "./img/products/zip-hoodie/obsidian/VIS-001/01-transparent.webp",
    "thumbnail": "./img/products/zip-hoodie/obsidian/VIS-001/03-thumbnail.webp",
    "price": null,
    "single": true,
    "gallery": [
      "./img/products/zip-hoodie/obsidian/VIS-001/01-transparent.webp",
      "./img/products/zip-hoodie/obsidian/VIS-001/02-studio.webp",
      "./img/products/zip-hoodie/obsidian/VIS-001/04-visible-detail.webp"
    ],
    "featured": true
  }
];

export function buildProducts() {
  return PRODUCTS.map(product => ({
    ...product,
    image: PRODUCT_MEDIA[product.image],
    thumbnail: PRODUCT_MEDIA[product.thumbnail],
    gallery: product.gallery.map(path => PRODUCT_MEDIA[path])
  }));
}
