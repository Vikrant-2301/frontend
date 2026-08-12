"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { products } from "@/components/products/ProductData";
import { useProfileCheck } from "@/hooks/useProfileCheck";
import { motion, AnimatePresence } from "framer-motion";
import { Tab, Popover, Transition } from "@headlessui/react";
import {
  FaStar, FaStarHalfAlt, FaRegStar, FaCheckCircle,
  FaRegHeart, FaHeart, FaShareAlt, FaLink, FaFacebookF, FaTwitter,
} from "react-icons/fa";
import {
  ArrowLeft, Download, ShieldCheck, Zap, Package,
  ChevronRight, Check, Lock, RefreshCw, Star, Filter, Sparkles, Eye, ChevronDown, ChevronUp, FileCode, Layers, HardDrive, Maximize2, X, ShoppingBag
} from "lucide-react";
import { useCart } from "@/context/CartContext";

// ─── Animations ───────────────────────────────────────────────────────────────
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeInView({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const useHasMounted = () => {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
};

// ─── Stars ───────────────────────────────────────────────────────────────────
const renderStars = (rating, size = "text-xs") => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) stars.push(<FaStar key={i} className={`text-amber-400 ${size}`} />);
    else if (i === Math.ceil(rating) && !Number.isInteger(rating))
      stars.push(<FaStarHalfAlt key={i} className={`text-amber-400 ${size}`} />);
    else stars.push(<FaRegStar key={i} className={`text-slate-300 ${size}`} />);
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
};

// ─── Wishlist ─────────────────────────────────────────────────────────────────
const WishlistButton = ({ productId }) => {
  const [inWishlist, setInWishlist] = useState(false);
  const hasMounted = useHasMounted();
  useEffect(() => {
    if (hasMounted) setInWishlist(localStorage.getItem(`wishlist-${productId}`) === "true");
  }, [productId, hasMounted]);
  const toggle = () => {
    const n = !inWishlist;
    setInWishlist(n);
    localStorage.setItem(`wishlist-${productId}`, String(n));
  };
  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
        inWishlist
          ? "bg-red-50 border-red-200 text-red-600"
          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      {inWishlist ? <FaHeart className="text-red-500 text-xs" /> : <FaRegHeart className="text-xs text-slate-400" />}
      {inWishlist ? "Saved" : "Save"}
    </button>
  );
};

// ─── Share ────────────────────────────────────────────────────────────────────
const SharePopover = ({ product }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  const url = typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
  const text = encodeURIComponent(`Check out: ${product.name}`);
  return (
    <Popover className="relative">
      <Popover.Button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all outline-none">
        <FaShareAlt className="text-xs text-slate-400" /> Share
      </Popover.Button>
      <Transition
        enter="transition ease-out duration-150"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-100"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Popover.Panel className="absolute right-0 z-30 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden p-1">
          <a
            href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <FaTwitter className="text-blue-400" /> Twitter / X
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <FaFacebookF className="text-blue-600" /> Facebook
          </a>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 rounded-lg hover:bg-slate-50 w-full transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <FaLink className="text-slate-400" />}
            {copied ? "Link Copied!" : "Copy Link"}
          </button>
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { checkProfileAndRedirect } = useProfileCheck();
  const { addToCart, isInCart } = useCart();
  const productId = Array.isArray(id) ? id[0] : id;
  const product = products.find((p) => String(p.id) === String(productId));

  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewSort, setReviewSort] = useState("newest");
  const [reviewFilter, setReviewFilter] = useState(0);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);

  const processedReviews = useMemo(() => {
    return product?.reviews
      .filter((r) => reviewFilter === 0 || Math.round(r.rating) === reviewFilter)
      .sort((a, b) => {
        if (reviewSort === "newest") return new Date(b.date) - new Date(a.date);
        if (reviewSort === "oldest") return new Date(a.date) - new Date(b.date);
        if (reviewSort === "highest") return b.rating - a.rating;
        if (reviewSort === "lowest") return a.rating - b.rating;
        return 0;
      });
  }, [product, reviewSort, reviewFilter]);

  // Stack reviews: show initial 2 reviews unless expanded
  const displayedReviews = useMemo(() => {
    if (showAllReviews) return processedReviews;
    return processedReviews?.slice(0, 2);
  }, [processedReviews, showAllReviews]);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center pt-28">
        <div className="text-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm max-w-md">
          <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-4">
            <Package className="w-6 h-6 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Resource Not Found</h2>
          <p className="text-slate-500 mb-6 text-sm">We couldn't locate this resource in our catalog.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all text-xs uppercase tracking-wider shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: product.reviews.filter((r) => Math.round(r.rating) === star).length,
    percentage: (product.reviews.filter((r) => Math.round(r.rating) === star).length / product.reviews.length) * 100,
  }));

  const recommendedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  const TABS = {
    Description: (
      <div className="text-slate-600 leading-relaxed text-sm space-y-3">
        <p>{product.description}</p>
        <p className="text-xs text-slate-500">
          Engineered for professional architects, designers, and visualization specialists. Fully vector/high-res assets designed to elevate elevation renders, section drawings, and client presentations.
        </p>
      </div>
    ),
    "What's Included": (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {product.features.map((f, i) => (
          <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-5 h-5 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-blue-600">
              <Check className="w-3 h-3" />
            </div>
            <span className="text-xs text-slate-800 font-medium leading-snug">{f}</span>
          </div>
        ))}
      </div>
    ),
    "Specifications & License": (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
          <div className="flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-[10px]">
            <FileCode className="w-3.5 h-3.5" /> File Formats
          </div>
          <p className="text-slate-800 font-semibold text-xs">.PAT, .ABR, .SVG, .PNG</p>
          <p className="text-slate-500 text-[11px]">Vector & Layered Photoshop Assets</p>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
          <div className="flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-wider text-[10px]">
            <Layers className="w-3.5 h-3.5" /> Software Compatibility
          </div>
          <p className="text-slate-800 font-semibold text-xs">Photoshop, Illustrator, Figma</p>
          <p className="text-slate-500 text-[11px]">Compatible with CC 2020 & newer</p>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold uppercase tracking-wider text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5" /> Commercial License
          </div>
          <p className="text-slate-800 font-semibold text-xs">100% Royalty-Free</p>
          <p className="text-slate-500 text-[11px]">Unlimited personal & client projects</p>
        </div>
      </div>
    ),
  };

  return (
    <div className="bg-slate-50 text-slate-900 font-sans min-h-screen selection:bg-blue-600 selection:text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* ══ TOP CLEARANCE PAGE CONTAINER (pt-[104px] ENSURES NO OVERLAP WITH FLOATING NAVBAR AT TOP-4) ══ */}
      <div className="pt-[104px] pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <FadeLine className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/products" className="hover:text-blue-600 transition-colors">Resources</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-900 font-semibold capitalize">{product.category}</span>
          </FadeLine>

          {/* ══ SINGLE-SCREEN E-COMMERCE HERO CARD ════════════════════════════ */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-7 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              
              {/* LEFT: Product Image Preview (Aspect 4:3 compact) */}
              <div className="lg:col-span-5 flex flex-col items-center w-full">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 group">
                  <img
                    src={product.images[selectedImage] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Badge Overlay */}
                  {product.isFree ? (
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-md shadow-sm">
                      Free Asset
                    </div>
                  ) : (
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-md shadow-sm">
                      Pro Resource
                    </div>
                  )}

                  <button
                    onClick={() => setIsFullscreenImage(true)}
                    className="absolute top-3 right-3 p-1.5 bg-slate-900/70 hover:bg-slate-900 backdrop-blur-md text-white rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Expand Preview"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-medium rounded-md">
                    Photoshop Ready
                  </div>
                </div>

                {/* Multi-image thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex items-center gap-2 mt-3 overflow-x-auto max-w-full pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`relative w-14 h-10 rounded-lg overflow-hidden border transition-all flex-shrink-0 ${
                          selectedImage === idx ? "border-blue-600 ring-2 ring-blue-600/20" : "border-slate-200 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 w-full mt-3">
                  {[
                    { icon: Zap, text: "Instant Download" },
                    { icon: ShieldCheck, text: "Royalty-Free" },
                    { icon: RefreshCw, text: "Lifetime Access" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[10px] text-slate-600 font-medium">
                      <Icon className="w-3 h-3 text-blue-600 flex-shrink-0" />
                      <span className="truncate">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: Product Details & Instant Purchase Action */}
              <div className="lg:col-span-7 flex flex-col justify-between w-full">
                <div>
                  {/* Category Pill & Share/Save */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <WishlistButton productId={product.id} />
                      <SharePopover product={product} />
                    </div>
                  </div>

                  {/* Product Title */}
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900 leading-tight mb-2">
                    {product.name}
                  </h1>

                  {/* Rating Stars & Verification */}
                  <div className="flex items-center gap-2 mb-3">
                    <a href="#reviews" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                      {renderStars(parseFloat(product.avgRating), "text-xs")}
                      <span className="text-xs font-bold text-slate-900">{product.avgRating}</span>
                      <span className="text-xs text-slate-500">({product.reviews.length} reviews)</span>
                    </a>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Verified Resource
                    </span>
                  </div>

                  {/* Description snippet */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Feature Pills */}
                  <div className="mb-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Highlights</p>
                    <div className="flex flex-wrap gap-2">
                      {product.features.slice(0, 3).map((feat, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-700 font-medium">
                          <Check className="w-3 h-3 text-blue-600 flex-shrink-0" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Purchase Card Box */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 mt-1">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Total Price</span>
                      <div className="flex items-baseline gap-2">
                        {product.isFree ? (
                          <>
                            <span className="text-2xl font-bold text-emerald-600">FREE</span>
                            <span className="text-xs text-slate-400 line-through">₹{product.price.toFixed(2)}</span>
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md">
                              100% OFF
                            </span>
                          </>
                        ) : (
                          <span className="text-2xl font-bold text-slate-900">₹{product.price.toFixed(2)}</span>
                        )}
                      </div>
                    </div>

                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-slate-400" /> SSL Secured
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={(e) => addToCart(product, e)}
                      className={`py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border flex items-center justify-center gap-1.5 ${
                        isInCart(product.id)
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 text-slate-600" />
                      <span>{isInCart(product.id) ? "In Cart" : "Add to Cart"}</span>
                    </button>

                    <button
                      onClick={() => {
                        addToCart(product);
                        if (!checkProfileAndRedirect("get this resource")) return;
                        router.push(`/checkout/${product.id}`);
                      }}
                      className="flex-1 py-3.5 px-5 rounded-xl font-bold text-xs sm:text-sm text-white uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md hover:bg-blue-700 active:scale-[0.99] flex items-center justify-center gap-2"
                      style={{ background: "#1d4ed8" }}
                    >
                      {product.isFree ? (
                        <>
                          <Download className="w-4 h-4" /> Download Free →
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" /> Checkout · ₹{product.price.toFixed(2)} →
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ══ SPECIFICATIONS TABS ═══════════════════════════════════════════════ */}
      <section className="py-12 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView className="mb-6">
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-700 mb-1 block">Specifications</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Technical Overview</h2>
          </FadeInView>

          <Tab.Group>
            <Tab.List className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit mb-6 overflow-x-auto max-w-full">
              {Object.keys(TABS).map((tab) => (
                <Tab
                  key={tab}
                  className={({ selected }) =>
                    classNames(
                      "px-4 py-2 text-xs font-semibold rounded-lg transition-all outline-none whitespace-nowrap",
                      selected ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                    )
                  }
                >
                  {tab}
                </Tab>
              ))}
            </Tab.List>
            <Tab.Panels>
              {Object.values(TABS).map((content, idx) => (
                <Tab.Panel key={idx} className="focus:outline-none">
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                    {content}
                  </motion.div>
                </Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      </section>

      {/* ══ REVIEWS SECTION — STACKED & COLLAPSIBLE ═══════════════════════════ */}
      <section id="reviews" className="py-12 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <FadeInView className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-4 border-b border-slate-200/80">
            <div>
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-700 mb-1 block">Community Feedback</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Ratings & Reviews</h2>
            </div>
            
            <div className="flex items-center gap-3">
              {reviewFilter > 0 && (
                <button
                  onClick={() => setReviewFilter(0)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-blue-300 transition-all shadow-sm"
                >
                  <Filter className="w-3 h-3 text-blue-600" /> Reset Filter
                </button>
              )}
              <select
                value={reviewSort}
                onChange={(e) => setReviewSort(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg px-3 py-1.5 outline-none focus:border-blue-500 cursor-pointer shadow-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
              </select>
            </div>
          </FadeInView>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Rating Summary Card */}
            <div className="lg:col-span-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm sticky top-28">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Overall Rating</p>
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100">
                  <span className="text-4xl font-bold text-slate-900 tracking-tight">{product.avgRating}</span>
                  <div>
                    {renderStars(parseFloat(product.avgRating), "text-sm")}
                    <p className="text-xs text-slate-500 mt-1">{product.reviews.length} verified reviews</p>
                  </div>
                </div>

                {/* Rating Distribution Bars */}
                <div className="space-y-2">
                  {ratingDistribution.map(({ star, percentage, count }) => (
                    <button
                      key={star}
                      onClick={() => setReviewFilter(reviewFilter === star ? 0 : star)}
                      className="w-full flex items-center gap-3 group text-left"
                    >
                      <span className={`text-xs font-bold w-6 ${reviewFilter === star ? "text-blue-600" : "text-slate-500"}`}>
                        {star}★
                      </span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${percentage}%`,
                            background: reviewFilter === star ? "#1d4ed8" : "#94a3b8",
                          }}
                        />
                      </div>
                      <span className="text-xs text-slate-400 w-4 text-right">{count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews List — STACKED / COLLAPSIBLE */}
            <div className="lg:col-span-8 space-y-3">
              {displayedReviews?.length > 0 ? (
                <>
                  <div className="space-y-3">
                    {displayedReviews.map((review) => {
                      const initials = review.name.split(" ").map((n) => n[0]).join("");
                      const timeAgo = Math.floor((new Date() - new Date(review.date)) / (1000 * 60 * 60 * 24));
                      const avatarColors = [
                        "bg-blue-100 text-blue-700",
                        "bg-emerald-100 text-emerald-700",
                        "bg-violet-100 text-violet-700",
                        "bg-amber-100 text-amber-700",
                      ];
                      const color = avatarColors[review.name.charCodeAt(0) % avatarColors.length];

                      return (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-blue-200 transition-all"
                        >
                          <div className="flex items-start gap-3.5">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${color}`}>
                              {initials}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <div>
                                  <p className="font-bold text-slate-900 text-xs">{review.name}</p>
                                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
                                    <FaCheckCircle className="text-[9px]" /> Verified Purchase
                                  </span>
                                </div>
                                <div className="flex flex-col items-end gap-0.5">
                                  {renderStars(review.rating, "text-[11px]")}
                                  <span className="text-[10px] text-slate-400">{timeAgo}d ago</span>
                                </div>
                              </div>
                              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">{review.comment}</p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* EXPAND / COLLAPSE TOGGLE BUTTON */}
                  {processedReviews.length > 2 && (
                    <div className="pt-2">
                      <button
                        onClick={() => setShowAllReviews(!showAllReviews)}
                        className="w-full py-3 px-4 rounded-xl bg-white border border-slate-200/80 hover:bg-slate-100 hover:border-slate-300 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                      >
                        {showAllReviews ? (
                          <>
                            <ChevronUp className="w-4 h-4 text-blue-600" /> Collapse Reviews
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4 text-blue-600" /> Read All {processedReviews.length} Reviews
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 rounded-2xl bg-white border border-slate-200/80 text-center shadow-sm">
                  <p className="text-xs font-medium text-slate-500">No reviews match your selected filter.</p>
                  <button onClick={() => setReviewFilter(0)} className="mt-2 text-xs text-blue-600 font-semibold hover:underline">
                    Clear filter
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ══ RELATED CATALOG SECTION ═══════════════════════════════════════════ */}
      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-blue-700 mb-1 block">Catalog</span>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">You Might Also Like</h2>
            </div>
            <Link href="/products" className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1">
              View Catalog <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </FadeInView>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedProducts.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="group flex flex-col bg-white border border-slate-200/80 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 mb-1 block">{p.category}</span>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1 mb-2">{p.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${p.isFree ? "text-emerald-600" : "text-slate-900"}`}>
                      {p.isFree ? "FREE" : `₹${p.price.toFixed(2)}`}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MOBILE STICKY PURCHASE BAR (E-Commerce Standard) ══════════════════ */}
      <div className="fixed bottom-0 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 flex items-center justify-between sm:hidden shadow-lg">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">{product.category}</span>
          <div className="flex items-baseline gap-1.5">
            <span className={`text-base font-bold ${product.isFree ? "text-emerald-600" : "text-slate-900"}`}>
              {product.isFree ? "FREE" : `₹${product.price.toFixed(2)}`}
            </span>
            {product.isFree && <span className="text-[10px] text-slate-400 line-through">₹{product.price.toFixed(2)}</span>}
          </div>
        </div>
        <button
          onClick={() => {
            if (!checkProfileAndRedirect("get this resource")) return;
            router.push(`/checkout/${product.id}`);
          }}
          className="py-2.5 px-5 rounded-xl font-bold text-xs text-white uppercase tracking-wider shadow-sm flex items-center gap-1.5"
          style={{ background: "#1d4ed8" }}
        >
          {product.isFree ? <Download className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
          {product.isFree ? "Get Free" : "Buy Now"}
        </button>
      </div>

      {/* ══ LIGHTBOX FULLSCREEN IMAGE MODAL ══════════════════════════════════ */}
      <AnimatePresence>
        {isFullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsFullscreenImage(false)}
          >
            <button
              onClick={() => setIsFullscreenImage(false)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
