export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "africaine" | "europeenne" | "americaine";
  tag?: string;
  spicy?: boolean;
  vegetarian?: boolean;
}

export const menuItems: MenuItem[] = [
  // ====== AFRICAINE ======
  {
    id: 1,
    name: "Riz Jollof Royal",
    description: "Riz épicé cuit dans une sauce tomate riche aux herbes africaines, servi avec poulet grillé et plantain frit",
    price: 16.90,
    image: "https://img.freepik.com/photos-premium/riz-jollof-plat-riz-aux-epices-traditionnelles-nigerianes-journee-nationale-du-riz-jollof_872147-14244.jpg",
    category: "africaine",
    tag: "Signature",
    spicy: true,
  },
  {
    id: 2,
    name: "Tagine Marocain",
    description: "Tajine d'agneau mijoté aux pruneaux, amandes grillées et épices ras el hanout, servi avec pain khobz",
    price: 22.50,
    image: "https://tse1.mm.bing.net/th/id/OIP.ov-D-6ySntDEA-yaH3VnnAHaE8?w=3000&h=2000&rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "africaine",
    tag: "Populaire",
  },
  {
    id: 3,
    name: "Poulet Yassa",
    description: "Poulet mariné au citron et à l'oignon caramélisé, sauce dijonaise sénégalaise, servi avec riz basmati",
    price: 18.90,
    image: "https://tse2.mm.bing.net/th/id/OIP.JWbH0zE3SaCsbav-QvQRQQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "africaine",
    spicy: true,
  },
  {
    id: 4,
    name: "Thieboudienne",
    description: "Le plat national sénégalais : riz cuit dans une sauce de poisson, légumes et épices traditionnelles",
    price: 19.50,
    image: "https://tse2.mm.bing.net/th/id/OIP.-cnpUi5Kw380PxmNlF_5dAHaHR?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "africaine",
    spicy: true,
  },
  {
    id: 5,
    name: "Mafé Boeuf",
    description: "Ragoût de bœuf à la sauce d'arachide, légumes mijotés et épices de l'Afrique de l'Ouest",
    price: 17.90,
    image: "https://www.avekapeti.com/uploads/cache/plat_picture_large/uploads/1625062014-avekapeti-aztoumafboeuf.jpg",
    category: "africaine",
  },
  {
    id: 6,
    name: "Plantain Doré & Sauce",
    description: "Plantain frit doré, sauce sucrée-épicée au piment, oignons caramélisés — idéal en entrée ou accompagnement",
    price: 9.90,
    image: "https://flawlessfood.co.uk/wp-content/uploads/2023/04/Fried-Plantain-16.jpg",
    category: "africaine",
    vegetarian: true,
  },

  // ====== EUROPEENNE ======
  {
    id: 7,
    name: "Bœuf Bourguignon",
    description: "Joues de bœuf braisées au vin rouge de Bourgogne, champignons sauvages, carottes, pommes de terre rôties",
    price: 26.00,
    image: "https://tse3.mm.bing.net/th/id/OIP.zfyEQPcZa95IOV3-JBmGyQHaEO?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
    tag: "Chef",
  },
  {
    id: 8,
    name: "Risotto aux Truffes",
    description: "Risotto crémeux à la truffe noire du Périgord, parmesan affiné 24 mois, huile de truffe et herbes fraîches",
    price: 28.50,
    image: "https://tse1.mm.bing.net/th/id/OIP.8_lQFVM3qEisHSs_UMSG2AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
    tag: "Populaire",
    vegetarian: true,
  },
  {
    id: 9,
    name: "Pavé de Saumon",
    description: "Pavé de saumon d'Écosse rôti, sauce hollandaise, asperges vertes et pommes de terre à la crème",
    price: 24.90,
    image: "https://tse3.mm.bing.net/th/id/OIP.u2dITvUIlB-otKVcghL6NgHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
  },
  {
    id: 10,
    name: "Entrecôte à la Française",
    description: "Entrecôte 300g maturée 28 jours, sauce béarnaise maison, frites dorées et salade verte",
    price: 32.00,
    image: "https://tse2.mm.bing.net/th/id/OIP.TMgOsbp07MeiYA8DLT38WQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
  },
  {
    id: 11,
    name: "Tagliatelles Carbonara",
    description: "Pâtes fraîches maison, guanciale croustillant, œuf fermier, pecorino romano et poivre noir concassé",
    price: 18.50,
    image: "https://tse3.mm.bing.net/th/id/OIP.rwuNdstKTz6L0K3_vfgAjQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
  },
  {
    id: 12,
    name: "Gazpacho Andalou",
    description: "Soupe froide de tomates fraîches, concombre, poivrons, ail et huile d'olive extra vierge espagnole",
    price: 11.00,
    image: "https://tse4.mm.bing.net/th/id/OIP.9QyWKTcnRbiWSXfkVl_uPgHaFS?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "europeenne",
    vegetarian: true,
  },

  // ====== AMERICAINE ======
  {
    id: 13,
    name: "Smoked BBQ Ribs",
    description: "Côtes de porc fumées 12h au hickory, sauce barbecue maison, coleslaw crémeux et corn bread",
    price: 27.90,
    image: "https://tse2.mm.bing.net/th/id/OIP.P5kfgoBvHmBysEf975oYcwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "americaine",
    tag: "Best-seller",
  },
  {
    id: 14,
    name: "The Ubuntu Burger",
    description: "Double smash burger au bœuf Black Angus, fromage cheddar affiné, bacon fumé, sauce secrète maison",
    price: 19.90,
    image: "https://images.unsplash.com/photo-1767769354862-8ddb1fb77e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWVyaWNhbiUyMGJicSUyMGJ1cmdlciUyMGZvb2QlMjBwbGF0ZXxlbnwxfHx8fDE3NzI1Nzk1ODV8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "americaine",
    tag: "Populaire",
  },
  {
    id: 15,
    name: "New York Cheesecake",
    description: "Cheesecake onctueux style New York, coulis de fruits rouges frais, base sablée au beurre",
    price: 9.50,
    image: "https://images.unsplash.com/photo-1704241485838-82f3ac5c8713?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5b3JrJTIwY2hlZXNlY2FrZSUyMGRlc3NlcnQlMjBwbGF0ZXxlbnwxfHx8fDE3NzI1Nzk1OTZ8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "americaine",
    vegetarian: true,
  },
  {
    id: 16,
    name: "Southern Fried Chicken",
    description: "Poulet croustillant mariné au babeurre, épices sudistes, waffles moelleux et sirop d'érable",
    price: 21.90,
    image: "https://tse1.mm.bing.net/th/id/OIP.4XFQ41AESi8uzUN4v1gpCgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "americaine",
    spicy: true,
  },
  {
    id: 17,
    name: "Mac & Cheese Gourmet",
    description: "Macaronis baignés dans une sauce triple fromage (gruyère, comté, cheddar), chapelure croustillante gratinée",
    price: 15.90,
    image: "https://tse2.mm.bing.net/th/id/OIP.__2uBGUYWaTr1Zvkz-0liQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "americaine",
    vegetarian: true,
  },
  {
    id: 18,
    name: "Clam Chowder",
    description: "Soupe crémeuse de palourdes à la Boston, pommes de terre, bacon croustillant, servie en pain brioché",
    price: 14.50,
    image: "https://tse1.mm.bing.net/th/id/OIP.1ifxCKv7t1wo06bvl4V0KAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "americaine",
  },
];
