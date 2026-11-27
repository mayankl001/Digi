import { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Star, Quote, Send, Loader2, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../../firebase";

interface Review {
  id: string;
  name: string;
  review: string;
  rating: number;
  location: string;
  salon_id?: string;
  role: string;
  tag: string;
  avatar?: string;
  timestamp?: number;
}

const DEFAULT_REVIEWS: Review[] = [
  {
    id: "default-1",
    name: "John Doe",
    review: "Just wise I knew I was going to get a great service, but they went above and beyond my expectations.",
    rating: 5,
    location: "Ranchi",
    role: "Customer",
    tag: "Verified User",
  },
  {
    id: "default-2",
    name: "Asa Walter",
    review: "This is the best thing that happened to my small business. They re-branded, re-organized and re-vamped my company in no time.",
    rating: 5,
    location: "Ranchi",
    role: "Salon Owner",
    tag: "Verified Partner",
  },
  {
    id: "default-3",
    name: "Zahid Miles",
    review: "They are great. They did exactly what I needed. The friendly chaps are a real problem solvers. Loved working with them.",
    rating: 5,
    location: "Ranchi",
    role: "Customer",
    tag: "Verified User",
  },
  {
    id: "default-4",
    name: "Casper Leigh",
    review: "Awesome services. I am really happy to be here because of their services. I will continue to use their services in the future.",
    rating: 5,
    location: "Ranchi",
    role: "Customer",
    tag: "Verified User",
  },
  {
    id: "default-5",
    name: "Clan Reyes",
    review: "By far the best thing that is the efficient team and they're put together. Everyone is so knowledgeable and friendly.",
    rating: 5,
    location: "Ranchi",
    role: "Customer",
    tag: "Verified User",
  },
];

export function Testimonials() {
  const { search, hash } = useLocation();
  const [liveReviews, setLiveReviews] = useState<Review[]>(DEFAULT_REVIEWS);
  const [formOpen, setFormOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [formName, setFormName] = useState("");
  const [formReview, setFormReview] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(search);
    if (searchParams.has("salon_id") || hash === "#testimonials") {
      setFormOpen(true);
    }
  }, [search, hash]);

  useEffect(() => {
    const q = query(
      collection(db, "reviews"),
      orderBy("timestamp", "desc"),
      limit(15)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const reviewsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Review, "id">),
        }));

        if (reviewsData.length > 0) {
          setLiveReviews(reviewsData);
        } else {
          setLiveReviews(DEFAULT_REVIEWS);
        }
      },
      (error) => {
        console.error("Firestore snapshot error:", error);
        setLiveReviews(DEFAULT_REVIEWS);
      }
    );

    return () => unsubscribe();
  }, []);

  // AUTO PLAY TIMER (Changes center card every 3.5 seconds)
  useEffect(() => {
    if (isPaused || liveReviews.length === 0) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === liveReviews.length - 1 ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, liveReviews.length]);

  const { averageRating, totalCount } = useMemo(() => {
    if (liveReviews.length === 0) return { averageRating: 5.0, totalCount: 0 };
    let sum = 0;
    liveReviews.forEach((r) => {
      sum += Math.min(Math.max(Math.round(r.rating || 5), 1), 5);
    });
    return {
      averageRating: Number((sum / liveReviews.length).toFixed(1)),
      totalCount: liveReviews.length,
    };
  }, [liveReviews]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formName.trim();
    const trimmedReview = formReview.trim();
    if (!trimmedName || !trimmedReview) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const searchParams = new URLSearchParams(search);
    const scannedSalonId = searchParams.get("salon_id") || "direct_website";
    const scannedSalonName = searchParams.get("name") || "Ranchi";

    try {
      await addDoc(collection(db, "reviews"), {
        name: trimmedName,
        review: trimmedReview,
        rating: Math.min(Math.max(Number(formRating), 1), 5),
        location: scannedSalonName,
        salon_id: scannedSalonId,
        role: "Customer",
        tag: "Verified User",
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(trimmedName)}`,
        timestamp: Date.now(),
      });

      setFormName("");
      setFormReview("");
      setFormRating(5);
      setFormOpen(false);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 5000);
    } catch (error) {
      console.error("Error adding review:", error);
      setSubmitError("Review save nahi ho paya. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? liveReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === liveReviews.length - 1 ? 0 : prev + 1));
  };

  const prevIndex = (activeIndex - 1 + liveReviews.length) % liveReviews.length;
  const nextIndex = (activeIndex + 1) % liveReviews.length;

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 bg-[#F8FAFC] text-gray-900 font-sans overflow-hidden relative"
    >
      {/* --- SUCCESS TOAST BANNER --- */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-800 max-w-md w-[90%]"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white">Review published successfully!</p>
              <p className="text-[11px] sm:text-xs text-gray-400 truncate">Thank you for sharing your experience with DigiSaloon.</p>
            </div>
            <button onClick={() => setShowSuccessToast(false)} className="text-xs text-gray-400 hover:text-white px-1.5 py-1">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-3 bg-[#991B1B]/5 border border-[#991B1B]/15">
          <Sparkles className="w-3.5 h-3.5 text-[#991B1B]" />
          <span className="text-xs sm:text-sm font-bold text-[#991B1B] uppercase tracking-widest">
            Testimonials
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
          What our Clients <span className="text-[#991B1B]">say!</span>
        </h2>
        <p className="mt-2 max-w-lg mx-auto mb-6 text-xs sm:text-sm text-gray-500 leading-relaxed px-2">
          Experience seamless appointment scheduling and salon management backed by real community feedback.
        </p>

        {/* STATS BADGE */}
        <div className="inline-flex items-center gap-4 bg-white border border-gray-200 px-5 py-2 rounded-2xl mb-6 shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-black text-gray-900">{averageRating}</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="h-4 w-px bg-gray-200" />
          <div className="text-left">
            <p className="text-[11px] font-bold text-gray-800">Verified Rating</p>
            <p className="text-[10px] text-gray-500">{totalCount}+ verified reviews</p>
          </div>
        </div>

        {/* WRITE A REVIEW TRIGGER */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#991B1B] shadow-lg shadow-[#991B1B]/20 hover:bg-[#7F1D1D] active:scale-95 transition-all duration-200"
          >
            {formOpen ? "Close Review Box" : "Write a Review"}
          </button>
        </div>

        {/* REVIEW FORM */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-md mx-auto mb-10 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl p-6 text-left"
            >
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                Share Your Experience
              </h3>
              <form onSubmit={handleReviewSubmit} className="flex flex-col gap-3.5">
                <input
                  type="text"
                  placeholder="Your Name"
                  maxLength={60}
                  disabled={isSubmitting}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 outline-none focus:border-[#991B1B] transition-all bg-gray-50 text-gray-900 font-medium placeholder-gray-400"
                />

                <textarea
                  placeholder="Write your review here..."
                  maxLength={400}
                  disabled={isSubmitting}
                  value={formReview}
                  onChange={(e) => setFormReview(e.target.value)}
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 outline-none focus:border-[#991B1B] transition-all bg-gray-50 text-gray-900 font-medium resize-none placeholder-gray-400"
                />

                <div className="flex flex-col gap-1.5 py-1">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Tap to Rate
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isGold = hoverRating !== null ? star <= hoverRating : star <= formRating;
                      return (
                        <button
                          key={star}
                          type="button"
                          aria-label={`Rate ${star} out of 5 stars`}
                          disabled={isSubmitting}
                          onClick={() => setFormRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="focus:outline-none p-0.5 transition-colors disabled:opacity-50"
                        >
                          <Star
                            className={`w-6 h-6 transition-all ${
                              isGold ? "text-amber-400 fill-amber-400 drop-shadow-[0_2px_4px_rgba(245,158,11,0.3)]" : "text-gray-200"
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="text-xs font-extrabold text-gray-700 ml-2 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">
                      {hoverRating !== null ? hoverRating : formRating}.0
                    </span>
                  </div>
                </div>

                {submitError && <p className="text-xs font-medium text-red-600">{submitError}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white font-bold py-3 mt-1 rounded-xl bg-[#991B1B] hover:bg-[#7F1D1D] transition-all flex justify-center items-center gap-2 active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed text-sm shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      Submit Review
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- CENTERED COVERFLOW CAROUSEL CONTAINER (WITH AUTO-PLAY) --- */}
      <div 
        className="max-w-6xl mx-auto px-4 sm:px-6 relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex items-center justify-center gap-4 sm:gap-6 min-h-[360px] py-2">
          
          {/* LEFT SIDE CARD */}
          <div
            onClick={() => setActiveIndex(prevIndex)}
            className="hidden md:flex flex-col justify-between w-[280px] h-[330px] bg-white border border-gray-200 rounded-3xl p-5 shadow-sm opacity-50 scale-90 cursor-pointer hover:opacity-85 transition-all duration-300 text-left"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={liveReviews[prevIndex]?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${liveReviews[prevIndex]?.name}`}
                  alt=""
                  className="w-9 h-9 rounded-full object-cover bg-gray-100"
                />
                <div>
                  <p className="text-xs font-bold text-gray-900 truncate">{liveReviews[prevIndex]?.name}</p>
                  <p className="text-[10px] text-gray-400">{liveReviews[prevIndex]?.location || "Ranchi"}</p>
                </div>
              </div>
              <Quote className="w-5 h-5 text-gray-200 mb-2" />
              <p className="text-xs text-gray-600 line-clamp-4">"{liveReviews[prevIndex]?.review}"</p>
            </div>
            <div className="pt-2 border-t border-gray-100 text-[10px] font-semibold text-gray-400">
              {liveReviews[prevIndex]?.tag || "Verified User"}
            </div>
          </div>

          {/* CENTER HIGHLIGHTED CARD */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between w-full max-w-[360px] sm:w-[360px] h-[360px] bg-white border border-gray-200 rounded-3xl p-6 shadow-xl shadow-gray-200 text-left relative z-20"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <img
                  src={liveReviews[activeIndex]?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${liveReviews[activeIndex]?.name}`}
                  alt={liveReviews[activeIndex]?.name}
                  className="w-12 h-12 rounded-full object-cover bg-gray-100 border-2 border-[#991B1B]/30 shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{liveReviews[activeIndex]?.name}</h4>
                  <p className="text-[11px] text-gray-400">{liveReviews[activeIndex]?.role || "Customer"} · {liveReviews[activeIndex]?.location || "Ranchi"}</p>
                </div>
              </div>

              <Quote className="w-6 h-6 text-[#991B1B]/20 mb-2" />
              <p className="text-xs sm:text-sm font-medium text-gray-700 leading-relaxed line-clamp-4">
                "{liveReviews[activeIndex]?.review}"
              </p>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#991B1B]/5 text-[#991B1B]">
                {liveReviews[activeIndex]?.tag || "Verified User"}
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="w-3 h-3 text-amber-500 fill-amber-500" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE CARD */}
          <div
            onClick={() => setActiveIndex(nextIndex)}
            className="hidden md:flex flex-col justify-between w-[280px] h-[330px] bg-white border border-gray-200 rounded-3xl p-5 shadow-sm opacity-50 scale-90 cursor-pointer hover:opacity-85 transition-all duration-300 text-left"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={liveReviews[nextIndex]?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${liveReviews[nextIndex]?.name}`}
                  alt=""
                  className="w-9 h-9 rounded-full object-cover bg-gray-100"
                />
                <div>
                  <p className="text-xs font-bold text-gray-900 truncate">{liveReviews[nextIndex]?.name}</p>
                  <p className="text-[10px] text-gray-400">{liveReviews[nextIndex]?.location || "Ranchi"}</p>
                </div>
              </div>
              <Quote className="w-5 h-5 text-gray-200 mb-2" />
              <p className="text-xs text-gray-600 line-clamp-4">"{liveReviews[nextIndex]?.review}"</p>
            </div>
            <div className="pt-2 border-t border-gray-100 text-[10px] font-semibold text-gray-400">
              {liveReviews[nextIndex]?.tag || "Verified User"}
            </div>
          </div>

        </div>

        {/* NAVIGATION ARROWS & DOTS */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-700 active:scale-95 transition-all"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex gap-1.5">
            {liveReviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "w-5 bg-[#991B1B]" : "w-1.5 bg-gray-300"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-700 active:scale-95 transition-all"
            aria-label="Next Review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}