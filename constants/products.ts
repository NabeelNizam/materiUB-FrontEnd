import { ProductItem } from "../types";

export const products: ProductItem[] = [
  {
    id: "d1",
    slug: "iced-caramel-macchiato",
    name: "Iced Caramel Macchiato",
    description: "Espresso dengan susu segar dan saus karamel lezat.",
    price: 35000,
    category: "coffe",
    imageUrl: "/img/menu/caramel.png",
    isAvailable: true,
  },
  {
    id: "d2",
    slug: "matcha-latte",
    name: "Matcha Latte",
    description: "Bubuk teh hijau premium Jepang yang dicampur dengan susu creamy.",
    price: 30000,
    category: "non coffe",
    imageUrl: "/img/menu/matcha.png",
    isAvailable: true,
  },
  {
    id: "d3",
    slug: "long-black",
    name: "Long Black",
    description: "Kopi hitam dengan karakter bold dan aroma yang kaya, cocok untuk penikmat rasa kopi yang autentik.",
    price: 20000,
    category: "coffe",
    imageUrl: "/img/menu/longblack.png",
    isAvailable: true,
  },
  {
    id: "d4",
    slug: "taro-latte",
    name: "Taro Latte",
    description: "Perpaduan taro yang lembut dan susu creamy untuk rasa manis yang pas.",
    price: 32000,
    category: "non coffe",
    imageUrl: "/img/menu/taro.png",
    isAvailable: true,
  },

  // Foods
  {
    id: "f1",
    slug: "truffle-french-fries",
    name: "Truffle French Fries",
    description: "Kentang goreng renyah dengan aroma truffle oil dan keju parmesan.",
    price: 25000,
    category: "food",
    imageUrl: "/img/menu/truffle_fries.jpg",
    isAvailable: true,
  },
  {
    id: "f2",
    slug: "chicken-katsu-curry",
    name: "Chicken Katsu Curry",
    description: "Nasi karage ayam dengan saus kari khas Jepang yang kental.",
    price: 45000,
    category: "food",
    imageUrl: "/img/menu/chicken_katsu_curry.jpg",
    isAvailable: true,
  }
];
