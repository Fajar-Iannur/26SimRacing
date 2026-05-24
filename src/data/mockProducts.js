export const products = [
  {
    id: 1,
    name: "MOZA FSR Formula Wheel",
    price: 649.00,
    brand: "MOZA",
    category: "Steering Wheel",
    images: [
      "public/moza fsr 2/moza fsr front.jpeg",
      "public/moza fsr 2/moza fsr back.jpeg" 
    ],
    sale: false,
    originalPrice: null,
  },
  {
    id: 2,
    name: "Simagic GT Neo",
    price: 289.00,
    brand: "SIMAGIC",
    category: "Steering Wheel",
    images: [
      "public/simagic gt neo/simagic gt neo front.png",
      "public/simagic gt neo/simagic gt neo rotate.png" 
    ],
    sale: true,
    originalPrice: 349.00,
  },
  {
    id: 3,
    name: "Asetek Invicta Formula Wheel",
    price: 1562.49,
    brand: "Asetek",
    category: "Steering Wheel",
    images: [
      "public/Asetek Invicta Formula Wheel/asetek-racing-invicta-steering-wheel-front.png",
      "public/Asetek Invicta Formula Wheel/Asetek-Invicta-Formula-Steering-wheel-front2.png",
      "public/Asetek Invicta Formula Wheel/Asetek-Invicta-Wheel-back.png"
    ],
    sale: false,
  },
  {
    id: 4,
    name: "Cube Controls F-Core",
    price: 438.00,
    brand: "Cube Controls",
    category: "Steering Wheel",
    images: [
      "public/Cube Controls F-Core/cube front.png",
      "public/Cube Controls F-Core/cube back.png",
      "public/Cube Controls F-Core/cube down.png"
    ],
    sale: false,
  },
  {
    id: 5,
    name: "Fanatec BMW M4 GT3",
    price: 1499.95,
    brand: "Fanatec",
    category: "Steering Wheel",
    images: [
      "public/Fanatec BMW M4 GT3/P_SW_BMW_GT3_H-01.png",
      "public/Fanatec BMW M4 GT3/P_SW_BMW_GT3_H-03.png",
      "public/Fanatec BMW M4 GT3/P_SW_BMW_GT3_H-04.png"
    ],
    sale: false,
  },
   {
    id: 6,
    name: "Custom your own wheel",
    price: 2000,
    brand: "26SIMRACING",
    category: "Steering Wheel",
    images: [
      "/blankwheel.png",
    ],
    sale: false,
  },

  // --- QUICK RELEASE ---
  {
    id: 101, // Pakai ID unik yang berbeda range
    name: "Pro-Spec Aluminum Quick Release",
    price: 89.00,
    brand: "26SIMRACING",
    category: "Quick Release",
    images: [
      "/quick release.jpeg"
    ],
    sale: false,
    originalPrice: null,
    variants: [
      { id: "v-moza", name: "Moza Racing Compatible" },
      { id: "v-simagic", name: "Simagic Compatible" },
      { id: "v-fanatec", name: "Fanatec Podium Hub" },
      { id: "v-70mm", name: "Standard 70mm PCD (Custom Base)" },
      { id: "v-50mm", name: "Standard 50.8mm PCD" }
    ]
  }
  // ... update produk lainnya dengan format array yang sama
];