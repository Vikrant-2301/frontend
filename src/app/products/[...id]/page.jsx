"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { products } from "@/components/products/ProductData"; // Make sure path is correct

// Third-party libraries for a premium experience
import { motion, AnimatePresence } from "framer-motion";
import { Tab, Popover, Transition } from "@headlessui/react";

// Icons
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaCheckCircle,
  FaChevronRight,
  FaRegHeart,
  FaHeart,
  FaShareAlt,
  FaLink,
  FaFacebookF,
  FaTwitter,
  FaArrowRight,
  FaFilter,
} from "react-icons/fa";

// --- 1. Framer Motion Animation Variants ---
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

// --- 2. Custom Hook for Fixing Hydration Errors ---
// This hook returns true only after the component has mounted on the client,
// preventing mismatches between server and client renders.
const useHasMounted = () => {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);
  return hasMounted;
};

// --- 3. Custom-Designed SVG Icon Components ---
const IconPhotoshop = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21 7.25C21 6.00736 20.0125 5 18.8125 5H5.1875C3.9875 5 3 6.00736 3 7.25V16.75C3 17.9926 3.9875 19 5.1875 19H18.8125C20.0125 19 21 17.9926 21 16.75V7.25Z"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.40039 15.2002V8.80019H9.46039C10.6604 8.80019 11.2004 9.40019 11.2004 10.6002C11.2004 11.8002 10.6604 12.4002 9.46039 12.4002H7.40039"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.6001 15.2002L16.6001 8.80019"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconHighRes = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 3L13.8892 8.05573H19.2221L14.6664 11.1667L16.5556 16.2225L12 13.1114L7.44439 16.2225L9.33358 11.1667L4.77793 8.05573H10.1108L12 3Z"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19 15V19M19 19V23M19 19H23M19 19H15"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconCommercial = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.5 9.5C17.5 12.5 12 18.5 12 18.5C12 18.5 6.5 12.5 6.5 9.5C6.5 6.46243 8.96243 4 12 4C15.0376 4 17.5 6.46243 17.5 9.5Z"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 11.5C13.1046 11.5 14 10.6046 14 9.5C14 8.39543 13.1046 7.5 12 7.5C10.8954 7.5 10 8.39543 10 9.5C10 10.6046 10.8954 11.5 12 11.5Z"
      stroke="#0d9488"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- 4. UI Helper & Sub-Components ---

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) stars.push(<FaStar key={i} className="text-amber-400" />);
    else if (i === Math.ceil(rating) && !Number.isInteger(rating))
      stars.push(<FaStarHalfAlt key={i} className="text-amber-400" />);
    else stars.push(<FaRegStar key={i} className="text-slate-300" />);
  }
  return <div className="flex items-center gap-1">{stars}</div>;
};

const WishlistButton = ({ productId }) => {
  const [inWishlist, setInWishlist] = useState(false);
  const hasMounted = useHasMounted(); // Use the hook here

  useEffect(() => {
    if (hasMounted) {
      // Only run this effect on the client
      const item = localStorage.getItem(`wishlist-${productId}`);
      setInWishlist(item === "true");
    }
  }, [productId, hasMounted]);

  const toggleWishlist = () => {
    const newValue = !inWishlist;
    setInWishlist(newValue);
    localStorage.setItem(`wishlist-${productId}`, String(newValue));
  };

  if (!hasMounted) {
    // Render a placeholder or default state during SSR and initial hydration
    return (
      <button className="flex items-center gap-2 text-sm font-medium text-slate-600">
        <FaRegHeart /> Add to Wishlist
      </button>
    );
  }

  return (
    <motion.button
      onClick={toggleWishlist}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
    >
      {inWishlist ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
      {inWishlist ? "In Wishlist" : "Add to Wishlist"}
    </motion.button>
  );
};

const SharePopover = ({ product }) => {
  const [copyStatus, setCopyStatus] = useState("Copy Link");

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopyStatus("Copied!");
      setTimeout(() => setCopyStatus("Copy Link"), 2000);
    });
  };

  const url =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : "";
  const text = encodeURIComponent(
    `Check out this amazing asset: ${product.name}!`
  );

  return (
    <Popover className="relative">
      <Popover.Button
        as={motion.button}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
      >
        <FaShareAlt /> Share
      </Popover.Button>
      <Transition
        as={motion.div}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Popover.Panel className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            <a
              href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              <FaTwitter /> Twitter
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              <FaFacebookF /> Facebook
            </a>
            <button
              onClick={handleCopy}
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 w-full text-left hover:bg-slate-100"
            >
              <FaLink /> {copyStatus}
            </button>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};

const ReviewCard = ({ review }) => {
  const reviewerInitials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("");
  const timeAgo = Math.floor(
    (new Date() - new Date(review.date)) / (1000 * 60 * 60 * 24)
  );
  return (
    <motion.div variants={fadeInUp} className="py-6">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm">
          {reviewerInitials}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-800">{review.name}</p>
              <p className="text-xs text-teal-600 flex items-center gap-1.5 mt-1">
                <FaCheckCircle /> Verified Purchase
              </p>
            </div>
            <div className="text-right">
              {renderStars(review.rating, "text-sm")}
              <p className="text-xs text-slate-500 mt-1">{timeAgo} days ago</p>
            </div>
          </div>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            {review.comment}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const ProductCard = ({ product }) => {
  return (
    <motion.div variants={fadeInUp} className="h-full">
      <Link href={`/products/${product.id}`} className="group block h-full">
        <div className="bg-white rounded-xl border border-slate-200 h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:border-teal-400 hover:-translate-y-1">
          <div className="aspect-video w-full bg-slate-100 overflow-hidden rounded-t-xl">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-5 flex flex-col flex-grow">
            <p className="text-xs font-semibold text-teal-600 uppercase">
              {product.category}
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
              {product.name}
            </h3>
            <div className="flex-grow mt-2 flex items-center gap-2">
              {renderStars(product.avgRating)}{" "}
              <span className="text-xs text-slate-500">
                ({product.reviews.length})
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xl font-bold text-slate-900">
                {product.isFree ? "FREE" : `₹${product.price.toFixed(2)}`}
              </p>
              {product.isFree && (
                <p className="text-base text-slate-400 line-through">
                  ₹{product.price.toFixed(2)}
                </p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// --- 5. Main Page Component ---
export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const product = products.find((prod) => String(prod.id) === String(id));

  const [reviewSort, setReviewSort] = useState("newest");
  const [reviewFilter, setReviewFilter] = useState(0);

  const processedReviews = useMemo(() => {
    return product?.reviews
      .filter(
        (r) => reviewFilter === 0 || Math.round(r.rating) === reviewFilter
      )
      .sort((a, b) => {
        if (reviewSort === "newest") return new Date(b.date) - new Date(a.date);
        if (reviewSort === "oldest") return new Date(a.date) - new Date(b.date);
        if (reviewSort === "highest") return b.rating - a.rating;
        if (reviewSort === "lowest") return a.rating - b.rating;
        return 0;
      });
  }, [product, reviewSort, reviewFilter]);

  if (!product) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-3xl font-bold text-slate-800">
            Product Not Found
          </h2>
          <p className="text-slate-500 mt-2">
            We couldn't find the product you're looking for.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
          >
            Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: product.reviews.filter((r) => Math.round(r.rating) === star).length,
    percentage:
      (product.reviews.filter((r) => Math.round(r.rating) === star).length /
        product.reviews.length) *
      100,
  }));

  const recommendedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const TABS = {
    Details: (
      <div className="prose prose-slate max-w-none text-slate-600">
        <p>{product.description}</p>
      </div>
    ),
    "What's Included": (
      <ul className="list-disc pl-5 space-y-2 text-slate-600">
        {product.features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    ),
    FAQ: (
      <div className="text-slate-600">
        <p>Common questions will be answered here.</p>
      </div>
    ),
  };

  return (
    <div className="bg-white text-slate-800">
      {/* --- Section 1: Product Hero --- */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start"
          >
            <motion.div
              variants={fadeInUp}
              className="aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 shadow-2xl shadow-slate-200"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="mt-10 lg:mt-0">
              <motion.div variants={fadeInUp}>
                <p className="text-sm font-bold uppercase tracking-widest text-teal-600">
                  {product.category}
                </p>
                <h1 className="mt-2 text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                  {product.name}
                </h1>
              </motion.div>

              <motion.p
                variants={fadeInUp}
                className="mt-4 text-lg text-slate-600 leading-relaxed"
              >
                {product.description.substring(0, 150)}...
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="mt-5 flex items-center gap-4"
              >
                <a
                  href="#reviews"
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                >
                  {renderStars(product.avgRating)}
                  <span className="font-medium">
                    ({product.reviews.length} reviews)
                  </span>
                </a>
                <div className="h-4 w-px bg-slate-200" />
                <WishlistButton productId={product.id} />
                <div className="h-4 w-px bg-slate-200" />
                <SharePopover product={product} />
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-8">
                {product.isFree ? (
                  <a
                    href={product.buyNow}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-slate-700 transition-transform duration-200 hover:scale-[1.02] shadow-lg shadow-slate-300"
                  >
                    Download for Free
                    <span className="text-slate-400">
                      (was ₹{product.price.toFixed(2)})
                    </span>
                    <FaArrowRight />
                  </a>
                ) : (
                  <button
                    onClick={() => router.push(`/checkout/${product.id}`)}
                    className="flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-slate-700 transition-transform duration-200 hover:scale-[1.02] shadow-lg shadow-slate-300"
                  >
                    {product.status === "preorder"
                      ? "Pre-order Now"
                      : "Proceed to Checkout"}{" "}
                    for ₹{product.price.toFixed(2)}
                    <FaArrowRight />
                  </button>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Section 2: Feature Highlights --- */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto">
                <IconPhotoshop />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Seamless Integration
              </h3>
              <p className="mt-1 text-slate-600">
                Optimized .PAT files for Adobe Photoshop.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto">
                <IconHighRes />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                High Resolution
              </h3>
              <p className="mt-1 text-slate-600">
                Crisp, detailed assets for professional prints.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto">
                <IconCommercial />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Royalty-Free
              </h3>
              <p className="mt-1 text-slate-600">
                Use in unlimited commercial projects.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Section 3: Detailed Information Tabs --- */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <Tab.Group>
            <Tab.List className="flex space-x-1 rounded-xl bg-slate-200 p-1">
              {Object.keys(TABS).map((tab) => (
                <Tab
                  key={tab}
                  className={({ selected }) =>
                    classNames(
                      "w-full rounded-lg py-2.5 text-sm font-medium leading-5",
                      "focus:outline-none focus:ring-2 ring-offset-2 ring-offset-teal-300 ring-white ring-opacity-60",
                      selected
                        ? "bg-white text-teal-700 shadow"
                        : "text-slate-600 hover:bg-white/[0.6]"
                    )
                  }
                >
                  {tab}
                </Tab>
              ))}
            </Tab.List>
            <Tab.Panels className="mt-6">
              {Object.values(TABS).map((content, idx) => (
                <Tab.Panel key={idx}>{content}</Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      </section>

      {/* --- Section 4: The Interactive Review Experience --- */}
      <section id="reviews" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-center text-slate-900">
              Loved by Creatives Worldwide
            </h2>
            <p className="mt-3 text-lg text-slate-600 text-center max-w-2xl mx-auto">
              Real feedback from our amazing community of architects and
              designers.
            </p>
          </motion.div>

          <div className="mt-12 lg:grid lg:grid-cols-3 lg:gap-x-12">
            <div className="lg:sticky top-24 self-start">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <p className="text-5xl font-extrabold text-slate-900">
                    {product.avgRating}
                  </p>
                  <div>
                    {renderStars(product.avgRating)}
                    <p className="text-sm text-slate-600">
                      Based on {product.reviews.length} reviews
                    </p>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  {ratingDistribution.map(({ star, percentage, count }) => (
                    <button
                      key={star}
                      onClick={() => setReviewFilter(star)}
                      className="w-full flex items-center gap-3 text-sm font-medium group"
                    >
                      <span
                        className={classNames(
                          "text-slate-600 w-12",
                          reviewFilter === star && "font-bold text-teal-600"
                        )}
                      >
                        {star} star
                      </span>
                      <div className="w-full bg-slate-200 rounded-full h-2.5 group-hover:bg-slate-300 transition">
                        <div
                          className="bg-amber-400 h-2.5 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-slate-500">
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
                {reviewFilter > 0 && (
                  <button
                    onClick={() => setReviewFilter(0)}
                    className="mt-4 text-sm font-semibold text-teal-600 hover:text-teal-800 w-full flex items-center justify-center gap-2"
                  >
                    <FaFilter /> Clear Filter
                  </button>
                )}
              </div>
              <button className="mt-6 w-full bg-white text-slate-800 border border-slate-300 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                Write a Review
              </button>
            </div>

            <div className="lg:col-span-2 mt-10 lg:mt-0">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">
                  {processedReviews?.length || 0} Reviews
                </h3>
                <select
                  value={reviewSort}
                  onChange={(e) => setReviewSort(e.target.value)}
                  className="text-sm font-medium border-slate-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                </select>
              </div>
              <div className="mt-4 divide-y divide-slate-200">
                {processedReviews?.length > 0 ? (
                  processedReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="font-semibold">
                      No reviews match your filter
                    </p>
                    <p className="text-sm text-slate-500">
                      Try clearing the filter to see all feedback.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 5: Recommended Products --- */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              You Might Also Like
            </h2>
            <p className="mt-2 text-lg text-slate-600 max-w-2xl mx-auto">
              Explore other assets to supercharge your creative workflow.
            </p>
          </motion.div>
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {recommendedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
          <div className="mt-16 text-center">
            <Link
              href="/products"
              className="inline-block bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
