export const products = [
  {
    id: 1,
    name: "Artisanal Truffle Olive Oil",
    category: "Specialty Oils",
    price: 1499,
    rating: 4.8,
    reviewsCount: 124,
    description: "Cold-pressed extra virgin olive oil infused with rare black winter truffles from the forests of Umbria. Adds a luxurious finish to pastas, risottos, and roasted vegetables.",
    image: "/images/truffle_oil.png",
    stock: 15,
    details: {
      volume: "250ml",
      origin: "Umbria, Italy",
      ingredients: ["Extra Virgin Olive Oil", "Dehydrated Black Truffle (Tuber Melanosporum)", "Natural Black Truffle Aroma"],
      allergens: ["None"],
      nutrition: {
        calories: "120 kcal per tbsp",
        fat: "14g",
        sodium: "0mg",
        carbs: "0g"
      }
    }
  },
  {
    id: 2,
    name: "Wild Himalayan Forest Honey",
    category: "Spreads & Sweeteners",
    price: 649,
    rating: 4.9,
    reviewsCount: 88,
    description: "Raw, unfiltered honey ethically harvested from wild hives in the high-altitude forests of the Himalayas. Rich in antioxidants with complex floral notes.",
    image: "/images/himalayan_honey.png",
    stock: 25,
    details: {
      volume: "350g",
      origin: "Uttarakhand, India",
      ingredients: ["100% Pure Raw Wild Forest Honey"],
      allergens: ["None"],
      nutrition: {
        calories: "64 kcal per tbsp",
        fat: "0g",
        sodium: "1mg",
        carbs: "17g"
      }
    }
  },
  {
    id: 3,
    name: "Artisanal Sourdough Boule",
    category: "Bakery",
    price: 349,
    rating: 4.7,
    reviewsCount: 142,
    description: "Slow-fermented for 36 hours using a heritage wild yeast starter. Baked in a stone-hearth oven for a blistering, caramelized crust and an airy, tangy interior.",
    image: "/images/sourdough_bread.png",
    stock: 8,
    details: {
      weight: "500g",
      origin: "In-house Bakery",
      ingredients: ["Organic Wheat Flour", "Water", "Sea Salt", "Natural Sourdough Culture"],
      allergens: ["Gluten"],
      nutrition: {
        calories: "180 kcal per slice (80g)",
        fat: "1g",
        sodium: "320mg",
        carbs: "36g"
      }
    }
  },
  {
    id: 4,
    name: "Alphonso Mango & Kashmiri Saffron Preserve",
    category: "Spreads & Sweeteners",
    price: 499,
    rating: 4.6,
    reviewsCount: 56,
    description: "Handcrafted preserve combining sun-ripened Devgad Alphonso mangoes with premium Kashmiri saffron strands. A rich, fragrant addition to your breakfast table.",
    image: "/images/mango_preserve.png",
    stock: 18,
    details: {
      weight: "220g",
      origin: "Maharashtra, India",
      ingredients: ["Alphonso Mango Pulp", "Organic Cane Sugar", "Lemon Juice", "Kashmiri Saffron Strands", "Fruit Pectin"],
      allergens: ["None"],
      nutrition: {
        calories: "45 kcal per tbsp",
        fat: "0g",
        sodium: "0mg",
        carbs: "11g"
      }
    }
  },
  {
    id: 5,
    name: "Malabar Single-Origin Dark Chocolate (85%)",
    category: "Chocolates & Confectionery",
    price: 399,
    rating: 4.9,
    reviewsCount: 210,
    description: "Bean-to-bar dark chocolate crafted from ethically sourced single-origin cacao beans of the Malabar Coast. Notes of ripe red berries, wood, and warm spices.",
    image: "/images/dark_chocolate.png",
    stock: 30,
    details: {
      weight: "80g",
      origin: "Kerala, India",
      ingredients: ["Cocoa Beans", "Cocoa Butter", "Organic Cane Sugar"],
      allergens: ["May contain traces of nuts and dairy"],
      nutrition: {
        calories: "220 kcal per 40g serving",
        fat: "18g",
        sodium: "2mg",
        carbs: "12g"
      }
    }
  },
  {
    id: 6,
    name: "Kashmiri Kahwa Green Tea",
    category: "Beverages",
    price: 899,
    rating: 4.8,
    reviewsCount: 95,
    description: "A traditional Kashmiri blend of fine green tea, whole green cardamom, cinnamon bark, crushed almonds, and premium saffron. Exceedingly fragrant and warming.",
    image: "/images/kahwa_tea.png",
    stock: 20,
    details: {
      quantity: "20 Pyramidal Silken Bags",
      origin: "Kashmir, India",
      ingredients: ["Green Tea Leaves", "Cardamom", "Cinnamon", "Almond Flakes", "Saffron Strands"],
      allergens: ["Nuts (Almonds)"],
      nutrition: {
        calories: "2 kcal per cup",
        fat: "0.1g",
        sodium: "0mg",
        carbs: "0.2g"
      }
    }
  },
  {
    id: 7,
    name: "Oak-Smoked Himalayan Cheddar Block",
    category: "Artisanal Cheese",
    price: 1299,
    rating: 4.7,
    reviewsCount: 72,
    description: "Crafted from fresh Himalayan pasture milk and aged for 12 months, then cold-smoked over natural oak chips. Intense savory depth with a smooth, firm texture.",
    image: "/images/smoked_cheddar.png",
    stock: 12,
    details: {
      weight: "200g",
      origin: "Himachal Pradesh, India",
      ingredients: ["Pasteurized Grass-Fed Cow's Milk", "Salt", "Cheese Cultures", "Vegetarian Rennet"],
      allergens: ["Milk (Dairy)"],
      nutrition: {
        calories: "115 kcal per 30g",
        fat: "9g",
        sodium: "180mg",
        carbs: "0.5g"
      }
    }
  },
  {
    id: 8,
    name: "Aged Modena Balsamic Glaze",
    category: "Specialty Oils",
    price: 1199,
    rating: 4.8,
    reviewsCount: 64,
    description: "A thick, velvety balsamic reduction made from authentic Aceto Balsamico di Modena IGP. Balanced sweet and sour profile, perfect for drizzling over cheeses and fruits.",
    image: "/images/balsamic_glaze.png",
    stock: 16,
    details: {
      volume: "150ml",
      origin: "Modena, Italy",
      ingredients: ["Cooked Grape Must", "Balsamic Vinegar of Modena (39%)", "Modified Corn Starch"],
      allergens: ["Contains Sulfites"],
      nutrition: {
        calories: "40 kcal per tbsp",
        fat: "0g",
        sodium: "5mg",
        carbs: "9g"
      }
    }
  },
  {
    id: 9,
    name: "Gourmet Coorg Espresso Roast Coffee",
    category: "Beverages",
    price: 749,
    rating: 4.9,
    reviewsCount: 118,
    description: "100% Arabica beans grown under natural shade canopies in Coorg. Dark roasted to unleash notes of dark chocolate, toasted hazelnuts, and a smooth, full-bodied finish.",
    image: "/images/espresso_coffee.png",
    stock: 22,
    details: {
      weight: "250g (Whole Beans)",
      origin: "Karnataka, India",
      ingredients: ["100% Arabica Coffee Beans"],
      allergens: ["None"],
      nutrition: {
        calories: "0 kcal",
        fat: "0g",
        sodium: "0mg",
        carbs: "0g"
      }
    }
  },
  {
    id: 10,
    name: "Sea Salt & Rosemary Crackers",
    category: "Bakery",
    price: 299,
    rating: 4.5,
    reviewsCount: 50,
    description: "Crisp, stone-ground wheat crackers seasoned with aromatic rosemary leaves and hand-harvested sea salt. The perfect companion for your cheese and charcuterie boards.",
    image: "/images/rosemary_crackers.png",
    stock: 40,
    details: {
      weight: "120g",
      origin: "In-house Bakery",
      ingredients: ["Wheat Flour", "Olive Oil", "Sea Salt", "Dried Rosemary Leaves", "Yeast"],
      allergens: ["Gluten"],
      nutrition: {
        calories: "130 kcal per serving (30g)",
        fat: "4g",
        sodium: "220mg",
        carbs: "20g"
      }
    }
  }
];
