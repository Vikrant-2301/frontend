// src/data/socialhubBookData.js
// Data for the Social Hub Book Publication
// type: "book"  → project appears in the physical book (with a page number)
// type: "qr"    → project only has a QR code pointing to the online project page

export const bookMeta = {
  title: "The Social Hub",
  subtitle: "Selected Works from the DiscoverArch Architecture Competition 2025",
  description:
    "A curated collection of outstanding student architectural projects that reimagine community spaces — fostering interaction, cultural exchange, and growth. This limited-edition publication celebrates the brightest minds shaping the future of social architecture.",
  coverImage: "/assets/competitions/socialhub/book-cover.png",
  fallbackCoverImage: "/assets/ui/socialhub.png",
  publishedYear: "2025",
  publisher: "DiscoverArch",
  totalPages: 120,
  edition: "Limited Edition",
  isbn: null, // Add ISBN when available
};

// Base URL for QR code links — update to production domain when deploying
export const BASE_URL = "https://www.discoverarch.org";

// Projects list
// For "book" type: include bookPage (page number in physical book)
// For "qr" type: bookPage is not required
export const bookProjects = [
  // ─── PRIZE WINNERS (In the Book) ─────────────────────────────────────
  {
    slug: "first-prize-winner",
    heading: "First Prize Winner",
    label: "1st Prize",
    studentName: "Neel Aniruddha Nafrey, Hussain Muffadel Zaveri",
    college: "Rachna Sansad Academy Of Architecture",
    description:
      "The first prize-winning entry recognized for its innovative approach to reimagining inclusive community spaces.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/w1.png",
    type: "book",
    bookPage: 12,
    accentColor: "#D4AF37", // Gold
  },
  {
    slug: "second-prize-winner",
    heading: "Second Prize Winner",
    label: "2nd Prize",
    studentName: "Laya Mariya Jose",
    college: "School of Planning and Architecture, New Delhi",
    description:
      "A design combining creativity and strong architectural solutions for dynamic social environments.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/w2.png",
    type: "book",
    bookPage: 28,
    accentColor: "#C0C0C0", // Silver
  },
  {
    slug: "third-prize-winner",
    heading: "Third Prize Winner",
    label: "3rd Prize",
    studentName: "Akanksha Dulloo",
    college: "School of Planning and Architecture, Delhi",
    description:
      "An outstanding design project that demonstrated exceptional spatial understanding and social sensitivity.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/w3.png",
    type: "book",
    bookPage: 44,
    accentColor: "#CD7F32", // Bronze
  },

  // ─── SPECIAL MENTIONS (QR Code Only) ──────────────────────────────────
  {
    slug: "special-mention-1",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Tharanya Shree",
    college: "RVS School of Architecture",
    description:
      "A unique and impactful project recognized for its distinctive design approach.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s1.png",
    type: "qr",
    accentColor: "#5EEAD4", // Teal
  },
  {
    slug: "special-mention-2",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Kadambari Jathar",
    college: "IDEAS, Nagpur",
    description:
      "A creative and well-presented design recognized for its spatial ingenuity.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s2.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-3",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Eekshitha S, Bhavya Nama, Eshikka Suresh Babu",
    college: "BMS College Of Architecture",
    description:
      "A thoughtful and detailed team project exploring social and community design.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s3.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-4",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Ishita Vijay, Rashi Sanklecha, Sneha Pawar, Gauri Patil",
    college: "L.S. Raheja School of Architecture",
    description:
      "A creative and well-developed team submission with strong design principles.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s4.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-5",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Priy Ranjan Yadav",
    college: "School of Planning and Architecture, Bhopal",
    description: "Exceptional design work showcasing mastery of social spatial design.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s5.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-6",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Pihu Diwan",
    college: "School of Planning and Architecture, Bhopal",
    description:
      "An innovative and well-crafted design approach to community architecture.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s6.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-7",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Trần Quang Huy, Lê Đình Minh Thư",
    college: "University of Architecture Ho Chi Minh City",
    description:
      "A distinctive international perspective on social and community space design.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s7.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-8",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Simran Sinha, Naveen Kumar M, Vidhu Smriti, Deepti Andrea N.",
    college: "School of Architecture and Planning, Anna University",
    description:
      "A well-executed and thoughtful design from a talented team.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s8.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-9",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Naishargi Gupta",
    college: "Anant National University",
    description:
      "A creative design approach exploring new dimensions of social architecture.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s9.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-10",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Harshitha N Kumar",
    college: "School of Planning and Architecture, Vijayawada",
    description:
      "A distinctive and well-detailed design recognized for its spatial innovation.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s10.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-11",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Kushvanth Kumar",
    college: "Vivekananda Global University",
    description:
      "An outstanding submission showcasing strong design vision and spatial thinking.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s11.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
  {
    slug: "special-mention-12",
    heading: "Special Mention",
    label: "Special Mention",
    studentName: "Stuti Agarwal",
    college: "Apeejay Institute of Technology - School of Architecture & Planning (AIT-SAP)",
    description:
      "A noteworthy design project demonstrating creativity and architectural excellence.",
    imgSrc:
      "https://pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev/assets/competitions/socialhub/winner/s12.png",
    type: "qr",
    accentColor: "#5EEAD4",
  },
];

// Helper: get only book-type projects
export const bookOnlyProjects = bookProjects.filter((p) => p.type === "book");

// Helper: get only QR-type projects
export const qrOnlyProjects = bookProjects.filter((p) => p.type === "qr");

// Helper: get project URL for QR code
export const getProjectUrl = (slug) =>
  `${BASE_URL}/featured/socialhub/${slug}`;

export default bookProjects;
