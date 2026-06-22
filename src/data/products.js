/**
 * SoleStride - Seed Shoe Catalog Data (products.js)
 * 
 * What is this?
 * A static array containing 12 premium footwear items.
 * When the application loads, this list is loaded into localStorage 
 * to act as our local database.
 */

export const initialProducts = [
  {
    id: "shoe_001",
    name: "SwiftRun Carbon Sneakers",
    brand: "AeroSport",
    category: "Sneakers",
    price: 119.99,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    rating: 4.8,
    reviewsCount: 156,
    description: "High-performance running sneakers featuring a lightweight carbon-fiber plate and responsive foam cushioning for explosive speed.",
    specifications: {
      "Upper Material": "Engineered Breathable Mesh",
      "Sole Material": "Carbon Plate + Responsive Foam",
      "Lacing Type": "Standard Athletic Laces",
      "Average Weight": "240g (Size 9)",
      "Pronation": "Neutral Support"
    }
  },
  {
    id: "shoe_002",
    name: "UrbanGlide Classic White",
    brand: "SoleSoft",
    category: "Sneakers",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
    stock: 25,
    rating: 4.7,
    reviewsCount: 312,
    description: "Minimalist full-grain white leather sneakers designed for daily urban streetwear. Extremely comfortable and versatile.",
    specifications: {
      "Upper Material": "Premium Full-Grain Leather",
      "Sole Material": "Vulcanized Non-slip Rubber",
      "Lacing Type": "Classic Flat Laces",
      "Average Weight": "310g (Size 9)",
      "Insole": "OrthoLite Comfort Cushioning"
    }
  },
  {
    id: "shoe_003",
    name: "TrailBlazer Waterproof Boots",
    brand: "TerraShield",
    category: "Boots",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800",
    stock: 12,
    rating: 4.9,
    reviewsCount: 84,
    description: "Heavy-duty waterproof hiking boots engineered for rocky terrain, featuring deep lug treads and high-ankle support cuffs.",
    specifications: {
      "Upper Material": "Waterproof Nubuck Leather + Gore-Tex",
      "Sole Material": "Vibram Megagrip Rubber",
      "Lacing Type": "Heavy-duty Speed Hooks",
      "Average Weight": "520g (Size 9)",
      "Waterproofing": "100% Waterproof Membrane"
    }
  },
  {
    id: "shoe_004",
    name: "SoleFlex Cushioned Runners",
    brand: "AeroSport",
    category: "Running",
    price: 99.99,
    imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
    stock: 18,
    rating: 4.6,
    reviewsCount: 220,
    description: "Everyday training shoes featuring a plush gel mid-sole. Ideal for long walks, light jogging, and gym workouts.",
    specifications: {
      "Upper Material": "Stretch-Knit Mesh fabric",
      "Sole Material": "SoleFlex Gel-infused EVA",
      "Lacing Type": "Standard Slip-resistant Laces",
      "Average Weight": "270g (Size 9)",
      "Heel Drop": "10 mm"
    }
  },
  {
    id: "shoe_005",
    name: "RoyalStep Patent Oxfords",
    brand: "ModaGroom",
    category: "Formal",
    price: 139.99,
    imageUrl: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    rating: 4.5,
    reviewsCount: 62,
    description: "Elegant patent leather Oxford dress shoes. Features a hand-painted finish and a cushioned leather lining for formal occasions.",
    specifications: {
      "Upper Material": "Mirror-Polished Patent Leather",
      "Sole Material": "Durable Tunit Dress Sole",
      "Lacing Type": "Closed Oxford Lacing",
      "Average Weight": "380g (Size 9)",
      "Lining": "Breathable Sheepskin Leather"
    }
  },
  {
    id: "shoe_006",
    name: "BreezeWalk Knit Slip-ons",
    brand: "SoleSoft",
    category: "Casual",
    price: 69.99,
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800",
    stock: 30,
    rating: 4.4,
    reviewsCount: 173,
    description: "Super light, breathable knit slip-on shoes. Easy to wear, slip-off, and wash. Perfect for warm summer climates.",
    specifications: {
      "Upper Material": "Recycled Elastic Knit Flyweave",
      "Sole Material": "FlexLite Ultra-foam",
      "Lacing Type": "Lace-free Slip-on",
      "Average Weight": "180g (Size 9)",
      "Washability": "Machine Washable (Cold)"
    }
  },
  {
    id: "shoe_007",
    name: "Elevate Block-Heel Sandals",
    brand: "ModaGroom",
    category: "Formal",
    price: 79.99,
    imageUrl: "/heel_sandals.png",
    stock: 14,
    rating: 4.6,
    reviewsCount: 48,
    description: "Trendy block-heel sandals featuring secure ankle straps and a padded footbed to ensure height without fatigue.",
    specifications: {
      "Upper Material": "Vegan Suede Leather",
      "Sole Material": "Flexible Synthetic Sole",
      "Heel Height": "2.5 Inches (Block Heel)",
      "Average Weight": "260g (Size 7)",
      "Closure": "Adjustable Buckle Strap"
    }
  },
  {
    id: "shoe_008",
    name: "AeroLight Aerobic Trainer",
    brand: "AeroSport",
    category: "Running",
    price: 109.99,
    imageUrl: "/aerobics_trainer.png",
    stock: 22,
    rating: 4.7,
    reviewsCount: 115,
    description: "Ultra-flexible workout shoe optimized for lateral cuts, weightlifting sessions, and cardio fitness routines.",
    specifications: {
      "Upper Material": "Engineered Ripstop Mesh",
      "Sole Material": "Multi-density Flex Rubber",
      "Lacing Type": "Dynamic Cable Lacing",
      "Average Weight": "220g (Size 9)",
      "Stability": "Reinforced Side Wraps"
    }
  },
  {
    id: "shoe_009",
    name: "TerraGrip Hiking Trail Shoes",
    brand: "TerraShield",
    category: "Boots",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
    stock: 16,
    rating: 4.8,
    reviewsCount: 94,
    description: "Low-profile trail shoes blending the durability of a hiking boot with the agility and speed of a running shoe.",
    specifications: {
      "Upper Material": "Synthetic Ripstop + Suede Overlays",
      "Sole Material": "TerraGrip High-traction Rubber",
      "Lacing Type": "Quick-pull Bungee Laces",
      "Average Weight": "360g (Size 9)",
      "Toe Cap": "Protective Rubber Mudguard"
    }
  },
  {
    id: "shoe_010",
    name: "StreetStyle Retro Suede",
    brand: "SoleSoft",
    category: "Sneakers",
    price: 95.99,
    imageUrl: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    rating: 4.5,
    reviewsCount: 185,
    description: "Classic court shoes wrapped in premium brushed suede. A retro look that fits perfectly with any casual outfit.",
    specifications: {
      "Upper Material": "Brushed Suede Leather",
      "Sole Material": "Stitched Gum Rubber Cupsole",
      "Lacing Type": "Wide Flat Cotton Laces",
      "Average Weight": "340g (Size 9)",
      "Inner Padding": "Soft Terry Cloth Lining"
    }
  },
  {
    id: "shoe_011",
    name: "CozyCloud Velvet Slippers",
    brand: "SoleSoft",
    category: "Casual",
    price: 49.99,
    imageUrl: "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&q=80&w=800",
    stock: 40,
    rating: 4.8,
    reviewsCount: 78,
    description: "Luxurious indoor slippers lined with thick shearling wool and wrapped in a plush velvet outer shell.",
    specifications: {
      "Upper Material": "Premium Velvet Textile",
      "Sole Material": "Flexible Waterproof TPR (Indoor/Outdoor)",
      "Lacing Type": "Slip-on open back",
      "Average Weight": "150g (Size 9)",
      "Lining": "Faux Shearling Insulation"
    }
  },
  {
    id: "shoe_012",
    name: "ActiveSport Gel Trainers",
    brand: "AeroSport",
    category: "Running",
    price: 125.99,
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    stock: 15,
    rating: 4.7,
    reviewsCount: 142,
    description: "Premium endurance running shoes designed for marathon training. Exceptional impact dispersion and heel lock design.",
    specifications: {
      "Upper Material": "Jacquard Double Mesh",
      "Sole Material": "Gel Cushioning + FlyteFoam Lyte",
      "Lacing Type": "Standard Athletic Laces",
      "Average Weight": "290g (Size 9)",
      "Support Type": "Overpronation/Stability Control"
    }
  }
];
