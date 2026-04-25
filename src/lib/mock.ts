// Mock data shaped to mirror what Swiggy MCP tool calls would return.
// Each block is annotated with the tool name we'd invoke in production.

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  etaMin: number;
  costForTwo: number;
  distanceKm: number;
  image: string; // emoji
  topDish: string;
  veg: boolean;
  surface: "food";
};

export type DineoutVenue = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  costForTwo: number;
  distanceKm: number;
  slot: string;
  offer?: string;
  image: string;
  surface: "dineout";
};

export type Grocery = {
  id: string;
  name: string;
  qty: string;
  price: number;
  mrp: number;
  image: string;
  category: string;
  surface: "instamart";
};

// search_restaurants(query="biryani") — Food MCP
export const FOOD: Restaurant[] = [
  {
    id: "f1",
    name: "Paradise Biryani",
    cuisine: "Hyderabadi · Biryani",
    rating: 4.4,
    etaMin: 28,
    costForTwo: 450,
    distanceKm: 1.4,
    image: "🍛",
    topDish: "Hyderabadi Chicken Dum",
    veg: false,
    surface: "food",
  },
  {
    id: "f2",
    name: "Dindigul Thalappakatti",
    cuisine: "South Indian · Biryani",
    rating: 4.3,
    etaMin: 32,
    costForTwo: 500,
    distanceKm: 2.1,
    image: "🍚",
    topDish: "Mutton Seeraga Samba",
    veg: false,
    surface: "food",
  },
  {
    id: "f3",
    name: "Saravana Bhavan",
    cuisine: "South Indian · Tiffin",
    rating: 4.5,
    etaMin: 22,
    costForTwo: 320,
    distanceKm: 0.9,
    image: "🥞",
    topDish: "Masala Dosa",
    veg: true,
    surface: "food",
  },
  {
    id: "f4",
    name: "Murugan Idli Shop",
    cuisine: "South Indian · Breakfast",
    rating: 4.6,
    etaMin: 18,
    costForTwo: 280,
    distanceKm: 0.6,
    image: "🍥",
    topDish: "Ghee Pongal",
    veg: true,
    surface: "food",
  },
  {
    id: "f5",
    name: "Behrouz Biryani",
    cuisine: "Mughlai · Biryani",
    rating: 4.2,
    etaMin: 38,
    costForTwo: 700,
    distanceKm: 3.2,
    image: "🥘",
    topDish: "Royal Murgh Biryani",
    veg: false,
    surface: "food",
  },
];

// search_dineout(cuisine, date, slot) — Dineout MCP
export const DINEOUT: DineoutVenue[] = [
  {
    id: "d1",
    name: "Avartana — ITC Grand Chola",
    cuisine: "Modern South Indian",
    rating: 4.8,
    costForTwo: 4500,
    distanceKm: 5.4,
    slot: "8:30 PM tonight",
    offer: "20% off · Swiggy One",
    image: "🌿",
    surface: "dineout",
  },
  {
    id: "d2",
    name: "Peshawri",
    cuisine: "North-West Frontier",
    rating: 4.6,
    costForTwo: 3200,
    distanceKm: 5.2,
    slot: "9:00 PM tonight",
    offer: "Flat ₹500 off",
    image: "🔥",
    surface: "dineout",
  },
  {
    id: "d3",
    name: "Junior Kuppanna",
    cuisine: "Chettinad",
    rating: 4.4,
    costForTwo: 1200,
    distanceKm: 2.8,
    slot: "7:45 PM tonight",
    image: "🌶️",
    surface: "dineout",
  },
  {
    id: "d4",
    name: "Absolute Barbecues",
    cuisine: "Live Grill · Buffet",
    rating: 4.3,
    costForTwo: 1800,
    distanceKm: 4.1,
    slot: "8:15 PM tonight",
    offer: "Buy 1 Get 1 weekdays",
    image: "🍖",
    surface: "dineout",
  },
];

// search_products(query) — Instamart MCP
export const INSTAMART: Grocery[] = [
  {
    id: "i1",
    name: "Amul Gold Milk",
    qty: "1 L",
    price: 72,
    mrp: 76,
    image: "🥛",
    category: "Dairy",
    surface: "instamart",
  },
  {
    id: "i2",
    name: "Bananas (Robusta)",
    qty: "6 pcs",
    price: 49,
    mrp: 60,
    image: "🍌",
    category: "Fruits",
    surface: "instamart",
  },
  {
    id: "i3",
    name: "Brown Eggs",
    qty: "12 pcs",
    price: 99,
    mrp: 120,
    image: "🥚",
    category: "Dairy",
    surface: "instamart",
  },
  {
    id: "i4",
    name: "Whole Wheat Bread",
    qty: "400 g",
    price: 55,
    mrp: 60,
    image: "🍞",
    category: "Bakery",
    surface: "instamart",
  },
  {
    id: "i5",
    name: "Lay's Magic Masala",
    qty: "78 g",
    price: 20,
    mrp: 20,
    image: "🥔",
    category: "Snacks",
    surface: "instamart",
  },
  {
    id: "i6",
    name: "Maggi Noodles",
    qty: "4 pack",
    price: 56,
    mrp: 60,
    image: "🍜",
    category: "Pantry",
    surface: "instamart",
  },
  {
    id: "i7",
    name: "Cold Brew Coffee",
    qty: "200 ml",
    price: 149,
    mrp: 180,
    image: "☕",
    category: "Beverages",
    surface: "instamart",
  },
  {
    id: "i8",
    name: "Dark Chocolate 70%",
    qty: "100 g",
    price: 220,
    mrp: 250,
    image: "🍫",
    category: "Snacks",
    surface: "instamart",
  },
];

// Photo-to-order recognition map.
// In production: image -> Vision LLM -> dish label -> search_restaurants(label)
export const DISH_TO_RESTAURANTS: Record<
  string,
  { dish: string; confidence: number; restaurantIds: string[] }
> = {
  "masala-dosa": {
    dish: "Masala Dosa",
    confidence: 0.96,
    restaurantIds: ["f3", "f4"],
  },
  "butter-chicken": {
    dish: "Butter Chicken",
    confidence: 0.93,
    restaurantIds: ["f5", "f1"],
  },
  "pani-puri": {
    dish: "Pani Puri",
    confidence: 0.89,
    restaurantIds: ["f4", "f3"],
  },
  biryani: {
    dish: "Hyderabadi Biryani",
    confidence: 0.97,
    restaurantIds: ["f1", "f2", "f5"],
  },
};

export type Suggestion = {
  emoji: string;
  title: string;
  body: string;
  cta: string;
  surface: "food" | "instamart" | "dineout";
};

export const ROTATING_SUGGESTIONS: Suggestion[] = [
  {
    emoji: "🌅",
    title: "Hot filter coffee in 18 min",
    body: "Murugan Idli Shop is open and your usual ghee pongal is available.",
    cta: "Reorder breakfast",
    surface: "food",
  },
  {
    emoji: "🥛",
    title: "Milk runs out tomorrow",
    body: "Auto-restock will add Amul Gold (1L) and brown eggs to your Instamart cart.",
    cta: "Approve restock",
    surface: "instamart",
  },
  {
    emoji: "🍷",
    title: "Friday plan for two?",
    body: "Avartana has an 8:30 PM slot. 20% off with Swiggy One — book in 2 taps.",
    cta: "Hold table",
    surface: "dineout",
  },
  {
    emoji: "🌧️",
    title: "Rain in Chennai · 7:20 PM",
    body: "Comfort picks: hot biryani from Paradise (28 min) or filter coffee delivered.",
    cta: "See picks",
    surface: "food",
  },
];
