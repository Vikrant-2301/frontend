// Utility to generate realistic dummy reviews with unique comments
const generateReviews = (total = 25) => {
  const generated = [];
  
  const names = [
    "Rohan", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Karan", "Meera", "Arjun", "Diya",
    "Nikhil", "Sanya", "Manish", "Tanya", "Ritesh", "Isha", "Rahul", "Simran", "Dev", "Ayesha"
  ];
  
  const comments = [
    "Absolutely essential for my workflow. Saved me hours!",
    "The quality is top-notch. Highly recommended for professionals.",
    "A fantastic resource. Well worth the download.",
    "Great asset pack, very easy to integrate into my projects.",
    "Exceeded my expectations. The detail is incredible.",
    "Good, but could use a few more variations.",
    "Exactly what I was looking for. Thank you!",
    "Really helps speed up my design process.",
    "High-quality resources, very professional.",
    "Works perfectly in Photoshop and Illustrator.",
    "Brilliant quality, impressed with the details.",
    "Super useful for architectural renders.",
    "Easy to use and implement in my designs.",
    "Time-saving and very professional.",
    "Enhances my project presentations significantly.",
    "Perfect for both beginners and experts.",
    "Exceptional quality, highly recommend!",
    "Very satisfied, will definitely use again.",
    "Adds a lot of realism to my visualizations.",
    "Love the variety and attention to detail."
  ];

  // Shuffle comments to ensure no repetition
  const shuffledComments = comments.sort(() => 0.5 - Math.random());

  for (let i = 0; i < total; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomRating = parseFloat((Math.random() * (5 - 3.8) + 3.8).toFixed(1));
    const randomComment = shuffledComments[i % shuffledComments.length]; // ensure unique
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 90));

    generated.push({
      id: `${randomName}-${i}`,
      name: randomName,
      rating: randomRating,
      comment: randomComment,
      date: date.toISOString(),
    });
  }

  return generated;
};

// Base product data
const baseProducts = [
  {
    id: "tree-brush-set",
    name: "Architectural Tree Brush Set",
    category: "Brushes",
    images: ["https://public-files.gumroad.com/1ujatkgs1kipcx87yyf3qi2bmmoc"],
    price: 199.99,
    description: "Looking to take your architectural visualizations to the next level? This exclusive Photoshop Tree Brush Bundle is designed to elevate your elevations, sections, and architectural illustrations effortlessly.",
    buyNow: "https://discoverarch0.gumroad.com/l/mnyvyn",
    isFree: true,
    productType: 'digital', // Added product type
    status: 'available',    // Added status
    features: [
      "High-Resolution Detailed Tree Brushes",
      "Artistic Watercolor Tree Brushes",
      "Versatile 2D Silhouette Tree Brushes",
      "Optimized for Adobe Photoshop",
    ],
  },
  {
    id: "photoshop-textures",
    name: "200+ Photoshop Textures",
    category: "Textures",
    images: ["https://public-files.gumroad.com/m10b12y9ks68yzb9mrk4989xjz1y"],
    price: 99.99,
    description: "Transform Your Designs with 200 High-Quality Photoshop Texture Patterns! Enhance realism and depth in your architectural presentations.",
    buyNow: "https://discoverarch0.gumroad.com/l/vtwqtg",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      "200 High-Resolution Photoshop Patterns (PAT Files)",
      "Diverse Material Collection",
      "Seamless & Tileable",
      "Easy Integration",
      "100% Royalty-Free",
    ],
  },
  {
    id: "concrete-textures",
    name: "100+ Concrete Textures",
    category: "Textures",
    images: ["https://public-files.gumroad.com/9hssyhux285pltb5d1llaujzowdi"],
    price: 199.99,
    description: "Enhance Your Designs with 100+ High-Quality Concrete Texture Patterns! Bring depth and realism to your architectural renders with this Photoshop Concrete Texture Pack.",
    buyNow: "https://discoverarch0.gumroad.com/l/hrhwz",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      "100+ High-Resolution Photoshop Patterns (PAT Files)",
      "Diverse Concrete Finishes",
      "Seamless & Tileable",
      "Easy Integration",
      "100% Royalty-Free",
    ],
  },
  {
    id: "wood-textures",
    name: "100+ Photoshop Wood Textures",
    category: "Textures",
    images: ["https://public-files.gumroad.com/rooh2vtxspch0fqngy1u47y7l2s7"],
    price: 99.99,
    description: "Elevate Your Designs with 100+ High-Quality Wood Texture Patterns! Add warmth and realism to your architectural renders with this Photoshop Wood Texture Pack.",
    buyNow: "https://discoverarch0.gumroad.com/l/twnki",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      "100+ High-Resolution Photoshop Patterns (PAT Files)",
      "Diverse Wood Finishes",
      "Seamless & Tileable",
      "Easy Integration",
      "100% Royalty-Free",
    ],
  },
  {
    id: "stone-textures",
    name: "100+ Photoshop Stone Textures",
    category: "Textures",
    images: ["https://public-files.gumroad.com/3pfarqk1rzfk681d2zakxvvccay9"],
    price: 99.99,
    description: "Enhance Your Designs with 100+ High-Quality Stone Texture Patterns! Achieve stunning realism in your architectural renders with this Photoshop Stone Texture Pack.",
    buyNow: "https://discoverarch0.gumroad.com/l/fxmjei",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      "100+ High-Resolution Photoshop Patterns (PAT Files)",
      "Diverse Stone Finishes",
      "Seamless & Tileable",
      "Easy Integration",
      "100% Royalty-Free",
    ],
  },
  {
    id: "silhouette-pack",
    name: "SVG Silhouette Pack",
    category: "Silhouettes",
    images: ["https://public-files.gumroad.com/tc6ghnanvoaswr213mfedv7ncqcf"],
    price: 99.99,
    description: "Enhance your architectural presentations, illustrations, and graphic designs with this SVG Silhouette Pack, perfect for adding sharp, scalable elements to your compositions.",
    buyNow: "https://discoverarch0.gumroad.com/l/usjat",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      "100+ High-Quality Vector Silhouettes",
      "Fully Scalable & Editable (SVG format)",
      "Compatible with All Major Design Software",
      "100% Royalty-Free for Commercial Use",
    ],
  },
  // {
  //   id: "social-hub-book",
  //   name: "DiscoverArch Social Hub Featured Entries Book",
  //   category: "Books",
  //   images: ["/assets/competitions/socialhub/winner/w1.png"],
  //   price: 249.99,
  //   description: "A compiled book of the most innovative and inspiring featured entries from the DiscoverArch Social Hub competition.",
  //   buyNow: "https://discoverarch0.gumroad.com/l/socialhub-book",
  //   isFree: false,
  //   productType: 'physical', // This is a deliverable product
  //   status: 'preorder',     // This is a pre-order item
  //   features: [
  //     "High-quality print and digital formats",
  //     "In-depth analysis of winning projects",
  //     "Interviews with the designers",
  //     "Perfect for students and professionals",
  //   ],
  // },
];

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const bylawsProducts = states.map(state => ({
    id: `building-bylaws-${state.toLowerCase().replace(/\s+/g, '-')}`,
    name: `Building Bylaws of ${state}`,
    category: "Bylaws",
    images: ["https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2112&auto=format&fit=crop"],
    price: 0,
    description: `Access and download the building bylaws for ${state} for free. Stay updated with the latest regulations for architectural and construction projects in ${state}.`,
    buyNow: "/assets/pdfs/dummy-bylaws.pdf",
    isFree: true,
    productType: 'digital',
    status: 'available',
    features: [
      `Official Building Bylaws for ${state}`,
      "Free to download",
      "PDF format",
    ],
}));

// Temporarily hide all Building Bylaws books from Resources
const allProducts = [...baseProducts];

// ... (export logic remains the same)
export const products = allProducts.map(product => {
    const allReviews = generateReviews(25);
    const totalRating = allReviews.reduce((sum, review) => sum + review.rating, 0);
    const avgRating = (totalRating / allReviews.length).toFixed(1);
    return { ...product, reviews: allReviews, avgRating };
});