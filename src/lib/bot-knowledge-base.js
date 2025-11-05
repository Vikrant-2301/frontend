// src/lib/bot-knowledge-base.js
import React from "react";
import { certificateData } from "@/data/certificateData.js";

// --- START: Levenshtein Distance (Typo-checking) ---
// This function calculates the "distance" between two strings.
// A low distance (e.g., 1 or 2) means it's a likely typo.
const levenshtein = (a, b) => {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = Array(a.length + 1)
    .fill(null)
    .map(() => Array(b.length + 1).fill(null));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1, // deletion
        matrix[i][j - 1] + 1, // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }
  return matrix[a.length][b.length];
};
// --- END: Levenshtein Distance ---

// --- START: KNOWLEDGE BASE ---
// This is the bot's "brain," built from all your project files.
const KNOWLEDGE_BASE = [
  // --- Greetings & General ---
  {
    keywords: ["hi", "hello", "hey", "yo", "greetings"],
    tags: ["good morning", "good afternoon"],
    answer: "Hello! How can I help you today?",
    isGreeting: true,
  },
  {
    keywords: ["help", "support", "contact"],
    tags: ["email", "phone", "talk to someone"],
    answer:
      "I can help with most questions! If you need to speak to a human, you can email our team at **contact.discoverarch@gmail.com** or find all our contact methods on the [Contact page](/contact).",
  },
  {
    keywords: ["thanks", "thank you", "thx"],
    tags: ["helpful", "great"],
    answer: "You're welcome! Is there anything else I can help you with?",
  },
  {
    keywords: ["bye", "goodbye", "later"],
    tags: ["see ya", "ttyl"],
    answer: "Goodbye! Have a great day.",
  },

  // --- Main Competition (SPA '25) ---
  {
    keywords: ["competition", "competitions", "register", "join"],
    tags: [
      "student project awards",
      "spa 2025",
      "live",
      "sign up",
      "current",
      "active",
    ],
    answer: () => {
      // Get current date. (We know from your file it's after Oct 12, 2025)
      const now = new Date("2025-11-05T21:02:30.000Z"); // Using the current time you provided
      const earlyBirdEnd = new Date("2025-11-15T23:59:00+05:30");
      const daysLeft = Math.ceil((earlyBirdEnd - now) / (1000 * 60 * 60 * 24));

      let deadlineInfo = "";
      if (daysLeft > 0) {
        deadlineInfo = `The **Early Bird** registration ends in **${daysLeft} days** (on Nov 15, 2025)!`;
      } else {
        deadlineInfo =
          "The Standard Registration deadline is Dec 30, 2025.";
      }

      return {
        text: `Registrations for our main competition, the **'Student Project Awards 2025'**, are LIVE! ${deadlineInfo} You can [register here](/register).`,
        state: "chatting",
      };
    },
  },
  {
    keywords: ["fee", "cost", "price"],
    tags: ["spa 2025", "how much", "registration fee"],
    answer:
      "Registration for the 'Student Project Awards 2025' is **₹150 per participant**. This fee applies for both individual and team entries.",
  },
  {
    keywords: ["deadline", "dates", "timeline"],
    tags: [
      "student project awards",
      "spa 2025",
      "submission date",
      "ends",
      "voting",
    ],
    answer:
      "Key dates for **'Student Project Awards 2025'**:\n• **Early Bird Ends:** Nov 15, 2025\n• **Standard Registration Ends:** Dec 30, 2025\n• **Late Registration Ends:** Jan 15, 2026\n• **Submission Deadline:** Jan 20, 2026\n• **Public Voting:** Mar 8 - Mar 18, 2026\n• **Winners Announced:** Apr 10, 2026",
  },
  {
    keywords: ["prize", "prizes", "winnings", "award"],
    tags: ["student project awards", "spa 2025"],
    answer:
      "The 'Student Project Awards 2025' has a total prize pool of **₹55,000**!\n• **1st Prize (Jury):** ₹20,000\n• **2nd Prize (Jury):** ₹15,000\n• **3rd Prize (Jury):** ₹10,000\n• **Public Choice:** ₹10,000\nWe also have 15 Honorable Mentions and Top 50 Shortlisted Certificates!",
  },
  {
    keywords: ["brief", "rules", "submission requirements"],
    tags: [
      "student project awards",
      "spa 2025",
      "judging",
      "criteria",
      "eligibility",
    ],
    answer:
      "The 'Student Project Awards 2025' is a showcase of your best academic work. \n• **Who:** Open to all undergrad & post-grad students (Architecture, Urban Planning, Landscape).\n• **Brief:** Submit your most compelling academic project. It's about showcasing your vision.\n• **Judging:** Concept, Functionality, Innovation, Sustainability, Context, and Presentation.\n• **Submission:** 2x A1 sheets (PDF), max 50MB, no names (use your Unique ID).",
  },
  {
    keywords: ["team", "team size", "solo"],
    tags: ["members", "different universities", "change team"],
    answer:
      "For the **'Student Project Awards 2025'**:\n• You can participate **solo** or in a **team of up to 4 members**.\n• Yes, team members **can be from different universities**.\n• You can add members after registering (up to 4) by emailing us with your Team ID.",
  },
  {
    keywords: ["submit", "submission portal"],
    tags: ["upload", "where do i submit", "spa 2025"],
    answer:
      "You can submit your project for the 'Student Project Awards 2025' directly from your **user dashboard** after you have registered. The submission link is also available in your dashboard.",
  },
  {
    keywords: ["copyright", "rights", "ownership"],
    tags: ["spa 2025", "legal"],
    answer:
      "You (the participant) retain full copyright of your work. By entering, you just grant DiscoverArch promotional rights to publish and feature your project on our platforms (always with full credit to you).",
  },

  // --- Past Competitions ---
  {
    keywords: ["past competitions", "social hub", "archiveda", "architopia"],
    tags: [
      "previous",
      "winners",
      "featured",
      "socialhub",
      "library",
      "dream house",
    ],
    answer:
      "We've hosted several successful competitions!\n• **The Social Hub:** Results are out! [See winners here](/featured/socialhub).\n• **ArchiVeda:** A library design challenge. [See winners here](/featured/archiveda).\n• **Architopia:** An architect's dream house. [See winners here](/featured/architopia).",
  },
  {
    keywords: ["jury", "judges"],
    tags: ["who judged"],
    answer:
      "The jury for **'The Social Hub'** included Ar. Utsav Kamboj, Ar. Ruchipurna Jena, and Ar. Jeet Kumar Gupta. The jury for **'Student Project Awards 2025'** will be unveiled soon!",
  },

  // --- Interactive Forms (Certificate) ---
  {
    keywords: ["certificate", "verify", "check my certificate"],
    tags: ["get certificate", "download certificate", "my certificate"],
    answer: () => ({
      text: "Sure, I can help with that. This is for 'The Social Hub' competition. To verify, please tell me your **Team ID** (e.g., archi_QFmwDs2VnpfU0G).",
      state: "awaiting_team_id", // Triggers the form state
    }),
  },
  {
    keywords: ["__internal_certificate_check"],
    answer: (params) => {
      const { teamId, email } = params;
      const participant = certificateData.find(
        (p) =>
          p.teamId.toLowerCase() === teamId.toLowerCase() &&
          p.email.toLowerCase() === email.toLowerCase()
      );

      if (participant) {
        return {
          text: `Success! I found a certificate for **${participant.name}** (${participant.type}). You can view and download it here: [View Certificate](/competitions/get-certificate/${participant.certificateId})`,
          state: "chatting",
        };
      } else {
        return {
          text: "Sorry, I couldn't find a certificate with that Team ID and Email. Please double-check your details and try again. You can also [verify your Team ID here](https://verify.discoverarch.org).",
          state: "chatting",
        };
      }
    },
  },

  // --- Site Features & Info ---
  {
    keywords: ["tools", "calculator", "calculators"],
    tags: ["scale", "far", "stair", "estimation"],
    answer:
      "We offer several free tools for architects!\n• **Estimation Calculator** (Long/Short Wall)\n• **Scale Converter**\n• **FAR Calculator**\n• **Staircase Calculator**\n• **Salary Calculator (A fun one!)**\n\nYou can access them all on our [Tools page](/tools).",
  },
  {
    keywords: ["resource", "resources", "assets"],
    tags: ["download", "brushes", "textures", "svg", "photoshop"],
    answer:
      "We have a bunch of **FREE** digital resources for designers:\n• Architectural Tree Brush Set\n• 200+ Photoshop Textures (Concrete, Wood, Stone)\n• SVG Silhouette Pack\n\nCheck them all out on our [Resources page](/products).",
  },
  {
    keywords: ["career", "join", "representative", "ambassador"],
    tags: ["internship", "work with us", "apply"],
    answer:
      "You can join our **DiscoverArch Representative Program**! It's a great way to gain experience, network globally, and earn perks like certificates and incentives up to ₹15,000. You can learn more and [apply here](/career).",
  },
  {
    keywords: ["team", "who are you", "founders"],
    tags: ["team members", "core team"],
    answer:
      "DiscoverArch was founded by Pratham Garg, Vikrant Yadav, and Rinku Pradhan. We also have an amazing core team and college representatives. You can [meet the whole team here](/team)!",
  },
  {
    keywords: ["about", "mission", "vision"],
    tags: ["what is discoverarch"],
    answer:
      "We are a global platform for showcasing and discovering architectural talent! Our mission is to connect architectural minds, foster learning through competitions, and empower creativity. Learn more [about us here](/about).",
  },
  {
    keywords: ["gallery", "projects"],
    tags: ["images", "photos"],
    answer:
      "You can see a gallery of our events, winners, and community moments on our [Gallery page](/gallery).",
  },

  // --- Account & Policy ---
  {
    keywords: ["refund", "policy", "cancel"],
    tags: ["money back", "terms", "privacy"],
    answer:
      "We have a strict **no returns/refunds policy**. Once a payment is made, it is non-refundable. You can read our [Refund Policy](/refund-policy), [Terms & Conditions](/terms-conditions), and [Privacy Policy](/privacy-policy) for all the details.",
  },
  {
    keywords: ["login", "password", "account"],
    tags: ["dashboard", "sign in", "reset password"],
    answer:
      "You can log in to your account [here](/auth/login). If you've forgotten your password, you can reset it on that page. Once logged in, you'll have access to your dashboard.",
  },
];
// --- END: KNOWLEDGE BASE ---

/**
 * Finds a matching reply from the knowledge base using keyword and typo analysis.
 * @param {string} userMessage - The user's input.
 * @returns {object} - An object containing the reply text, state, etc.
 */
export const getSmarterBotReply = (userMessage) => {
  const msg = userMessage.toLowerCase().trim();
  if (msg === "") return null;

  const defaultReply = {
    id: Date.now(),
    from: "bot",
    text: (
      <div className="text-sm text-gray-800 space-y-2">
        <p>
          I'm sorry, I don't have the answer to that. You can try asking
          another question or contacting our team directly.
        </p>
        <div className="flex space-x-2">
          <a
            href={`https://api.whatsapp.com/send?phone=919889101119`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-green-500 text-white text-xs px-3 py-2 rounded-full hover:bg-green-600 transition"
          >
            Message Us
          </a>
          <a
            href={`mailto:contact.discoverarch@gmail.com`}
            className="flex-1 text-center bg-blue-500 text-white text-xs px-3 py-2 rounded-full hover:bg-blue-600 transition"
          >
            Email Us
          </a>
        </div>
      </div>
    ),
    needsFeedback: false,
    state: "chatting",
  };

  // --- 0. Handle Internal Form Submissions ---
  if (msg.startsWith("__internal_certificate_check:")) {
    const [_, teamId, email] = msg.split(":");
    const item = KNOWLEDGE_BASE.find((item) =>
      item.keywords.includes("__internal_certificate_check")
    );
    const result = item.answer({ teamId, email });
    return {
      id: Date.now(),
      from: "bot",
      text: result.text,
      needsFeedback: true,
      state: result.state,
    };
  }

  // --- 1. Primary Search (Exact match or `includes`) ---
  // This is fast and handles most common cases.
  for (const item of KNOWLEDGE_BASE) {
    if (item.keywords.includes("__internal")) continue; // Skip private functions

    const allTerms = [...(item.keywords || []), ...(item.tags || [])].map((t) =>
      t.toLowerCase()
    );
    const found = allTerms.some((term) => msg.includes(term));

    if (found) {
      let result;
      if (typeof item.answer === "function") {
        result = item.answer();
      } else {
        result = { text: item.answer, state: "chatting" };
      }
      return {
        id: Date.now(),
        from: "bot",
        text: result.text,
        needsFeedback: !item.isGreeting,
        state: result.state || "chatting",
      };
    }
  }

  // --- 2. Secondary Search (Typo-Correction) ---
  // If no match, check for typos. This is slower but smarter.
  const userWords = msg.split(" ");
  let bestMatch = null;
  let minDistance = 3; // Only accept close typos (2 or less)

  for (const item of KNOWLEDGE_BASE) {
    if (item.keywords.includes("__internal")) continue;

    // We only check against primary keywords for typos, not all tags
    const primaryKeywords = item.keywords.map((k) => k.toLowerCase());

    for (const userWord of userWords) {
      if (userWord.length < 4) continue; // Ignore small words
      for (const kw of primaryKeywords) {
        const distance = levenshtein(userWord, kw);
        if (distance < minDistance) {
          minDistance = distance;
          bestMatch = item;
        }
      }
    }
  }

  if (bestMatch) {
    console.log(
      `Typo match found: "${userMessage}" -> matched "${bestMatch.keywords[0]}"`
    );
    let result;
    if (typeof bestMatch.answer === "function") {
      result = bestMatch.answer();
    } else {
      result = { text: bestMatch.answer, state: "chatting" };
    }
    return {
      id: Date.now(),
      from: "bot",
      text: result.text,
      needsFeedback: !bestMatch.isGreeting,
      state: result.state || "chatting",
    };
  }

  // 3. If no match at all, return default.
  return defaultReply;
};