import { PrismaClient, type ProductCondition } from "@prisma/client";

const prisma = new PrismaClient();

const IMG = (name: string) => `/uploads/${name}`;

const products = [
  {
    id: "lg-oled-c2-42",
    name: "TV OLED Smart LG C2 42 (106cm) 4K | WebOS | Cinema HDR",
    brand: "LG",
    price: 600.72,
    oldPrice: 800,
    image: IMG("p-tv.jpg"),
    images: [IMG("p-tv.jpg"), IMG("p-laptop.jpg"), IMG("p-fridge.jpg"), IMG("p-tv.jpg")],
    category: "Images et son",
    description:
      "TV OLED Smart LG C2 42 (106cm) 4K — la meilleure OLED polyvalente. Processeur AI α9 Gen5, Dolby Vision IQ, Dolby Atmos, 100% fidélité couleurs.",
    condition: "neuf" as ProductCondition,
    rating: 4,
    stock: 2,
    variants: {
      name: "Taille",
      options: [
        { label: '106 cm (42")', value: "42", priceDelta: 0 },
        { label: '121 cm (48")', value: "48", priceDelta: 200 },
        { label: '139 cm (55")', value: "55", priceDelta: 500 },
        { label: '164 cm (65")', value: "65", priceDelta: 900 },
        { label: '196 cm (77")', value: "77", priceDelta: 1800 },
      ],
    },
  },
  {
    id: "asus-zenbook",
    name: "Asus Zenbook 14 OLED",
    brand: "ASUS",
    price: 1499,
    image: IMG("p-laptop.jpg"),
    images: [IMG("p-laptop.jpg"), IMG("p-tv.jpg"), IMG("p-phone.jpg"), IMG("p-laptop.jpg")],
    category: "Appareils",
    description: 'Ultrabook léger avec écran OLED 14", processeur Intel Core i7 et 16Go RAM.',
    condition: "neuf" as ProductCondition,
    rating: 5,
    stock: 5,
    variants: {
      name: "Configuration",
      options: [
        { label: "8 Go / 256 Go", value: "8-256", priceDelta: 0 },
        { label: "16 Go / 512 Go", value: "16-512", priceDelta: 200 },
        { label: "32 Go / 1 To", value: "32-1to", priceDelta: 500 },
      ],
    },
  },
  {
    id: "cafetiere-moulinex",
    name: "Cafétière Moulinex Subito",
    brand: "Moulinex",
    price: 100,
    oldPrice: 234,
    image: IMG("p-coffee.jpg"),
    images: [IMG("p-coffee.jpg"), IMG("p-fridge.jpg"), IMG("p-brush.jpg"), IMG("p-coffee.jpg")],
    category: "Petit Electroménager",
    description: "Cafétière filtre 1.25L avec maintien au chaud automatique.",
    condition: "neuf" as ProductCondition,
    rating: 4,
    stock: 10,
    variants: {
      name: "Couleur",
      options: [
        { label: "Noir", value: "noir" },
        { label: "Inox", value: "inox", priceDelta: 20 },
      ],
    },
  },
  {
    id: "brosse-dent",
    name: "Brosse à dent électrique Oral-B",
    brand: "Oral-B",
    price: 132,
    oldPrice: 324,
    image: IMG("p-brush.jpg"),
    images: [IMG("p-brush.jpg"), IMG("p-coffee.jpg"), IMG("p-brush.jpg"), IMG("p-fridge.jpg")],
    category: "Soins personnels",
    description: "Brosse à dents électrique rechargeable avec 3 modes de nettoyage.",
    condition: "neuf" as ProductCondition,
    rating: 4,
    stock: 25,
    variants: null,
  },
  {
    id: "mini-frigo",
    name: "Mini Frigo Compact",
    brand: "Bosch",
    price: 300,
    image: IMG("p-fridge.jpg"),
    images: [IMG("p-fridge.jpg"), IMG("p-tv.jpg"), IMG("p-laptop.jpg"), IMG("p-fridge.jpg")],
    category: "Gros Electroménager",
    description: "Mini réfrigérateur 90L silencieux, idéal bureau ou studio.",
    condition: "reconditionne" as ProductCondition,
    rating: 4,
    stock: 3,
    variants: null,
  },
  {
    id: "smartphone-x",
    name: "Smartphone Pro 128Go",
    brand: "Apple",
    price: 899,
    oldPrice: 1099,
    image: IMG("p-phone.jpg"),
    images: [IMG("p-phone.jpg"), IMG("p-laptop.jpg"), IMG("p-tv.jpg"), IMG("p-phone.jpg")],
    category: "Mobile",
    description: 'Smartphone haut de gamme, écran OLED 6.1", triple capteur photo.',
    condition: "neuf" as ProductCondition,
    rating: 5,
    stock: 8,
    variants: {
      name: "Stockage",
      options: [
        { label: "128 Go", value: "128", priceDelta: 0 },
        { label: "256 Go", value: "256", priceDelta: 100 },
        { label: "512 Go", value: "512", priceDelta: 250 },
      ],
    },
  },
  {
    id: "chaise-anglaise",
    name: "Chaise anglaise céramique",
    brand: "Roca",
    price: 100,
    oldPrice: 200,
    image: IMG("p-toilet.jpg"),
    images: [IMG("p-toilet.jpg"), IMG("p-fridge.jpg"), IMG("p-toilet.jpg"), IMG("p-brush.jpg")],
    category: "Jardin et Bricolage",
    description: "Cuvette WC suspendue en céramique blanche, design moderne.",
    condition: "neuf" as ProductCondition,
    rating: 4,
    stock: 4,
    variants: null,
  },
];

const carriers = [
  {
    id: "jne",
    name: "Colis Rapide SN",
    price: 200,
    description: "Livraison standard Dakar & banlieue — 3 à 5 jours ouvrés",
  },
  {
    id: "tiki",
    name: "Paiement Express Dakar",
    price: 140,
    description: "Livraison économique — Thiès, Rufisque, Pikine",
  },
  {
    id: "dhl",
    name: "DHL Sénégal",
    price: 500,
    description: "Express national — 24 à 48 h (Dakar, Saint-Louis, Ziguinchor)",
  },
];

const baseContact = {
  name: "Amadou Diop",
  countryCode: "+221",
  phone: "77 612 43 21",
  email: "amadou.diop@wokatroc.sn",
  address: "Avenue Cheikh Anta Diop, Plateau — Immeuble Kaliax, 3e étage",
  country: "SN",
  province: "dakar",
  zip: "12500",
};

async function main() {
  console.log("Seeding database...");

  await prisma.orderHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.carrier.deleteMany();

  for (const c of carriers) {
    await prisma.carrier.create({ data: c });
  }

  for (const p of products) {
    await prisma.product.create({
      data: {
        id: p.id,
        name: p.name,
        brand: p.brand,
        price: p.price,
        oldPrice: p.oldPrice ?? null,
        image: p.image,
        images: p.images,
        category: p.category,
        description: p.description,
        condition: p.condition,
        rating: p.rating,
        variants: p.variants ?? undefined,
        stock: p.stock,
      },
    });
  }

  const now = Date.now();
  const day = 86400000;

  await prisma.order.create({
    data: {
      id: "WK-2A4F9C",
      date: new Date(now - day * 3),
      contact: baseContact,
      carrierId: "dhl",
      carrierPrice: 500,
      paymentMethod: "card",
      subtotal: 1499,
      shipping: 500,
      total: 1999,
      status: "expedie",
      items: {
        create: [
          {
            productId: "asus-zenbook",
            name: "Asus Zenbook 14 OLED",
            image: IMG("p-laptop.jpg"),
            price: 1499,
            qty: 1,
            variant: "16Go / 512Go",
          },
        ],
      },
      history: {
        create: [
          {
            at: new Date(now - day * 3),
            status: "en_preparation",
            note: "Commande reçue",
          },
          {
            at: new Date(now - day * 2),
            status: "expedie",
            note: "Confiée au transporteur DHL",
          },
        ],
      },
    },
  });

  await prisma.order.create({
    data: {
      id: "WK-71B0DE",
      date: new Date(now - day * 12),
      contact: baseContact,
      carrierId: "jne",
      carrierPrice: 200,
      paymentMethod: "momo",
      subtotal: 332,
      shipping: 200,
      total: 532,
      status: "livre",
      items: {
        create: [
          {
            productId: "cafetiere-moulinex",
            name: "Cafétière Moulinex Subito",
            image: IMG("p-coffee.jpg"),
            price: 100,
            qty: 2,
          },
          {
            productId: "brosse-dent",
            name: "Brosse à dent électrique Oral-B",
            image: IMG("p-brush.jpg"),
            price: 132,
            qty: 1,
          },
        ],
      },
      history: {
        create: [
          { at: new Date(now - day * 12), status: "en_preparation" },
          { at: new Date(now - day * 11), status: "expedie" },
          {
            at: new Date(now - day * 9),
            status: "livre",
            note: "Remise au point relais",
          },
        ],
      },
    },
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
