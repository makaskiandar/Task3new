
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Smartphone,
  Laptop,
  Watch,
  Headphones,
  House,
  Car,
  ArrowRight,
  PlusCircle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Sparkles,
  Tag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import ProductCard from "../../Components/ProductCard/ProductCard";

import products from "../../data/products";
import laptopProducts from "../../data/laptopProducts";
import accessoryProducts from "../../data/accessoryProducts";
import audioGamingProducts from "../../data/audioGamingProducts";
import homeApplianceProducts from "../../data/homeApplianceProducts";
import vehicleProducts from "../../data/vehicleProducts";

// ==================================================
// HERO SLIDER IMAGES
// ==================================================

const heroSlides = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1800&q=90",

  "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1800&q=90",

  "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1800&q=90",
];

// ==================================================
// CATEGORIES
// ==================================================

const categories = [
  {
    name: "Mobiles",
    path: "/mobiles",
    icon: Smartphone,
    data: products,
  },
  {
    name: "Laptops",
    path: "/laptops",
    icon: Laptop,
    data: laptopProducts,
  },
  {
    name: "Accessories",
    path: "/accessories",
    icon: Watch,
    data: accessoryProducts,
  },
  {
    name: "Audio & Gaming",
    path: "/audio-gaming",
    icon: Headphones,
    data: audioGamingProducts,
  },
  {
    name: "Home & Appliances",
    path: "/home-appliances",
    icon: House,
    data: homeApplianceProducts,
  },
  {
    name: "Vehicles & Bikes",
    path: "/vehicles",
    icon: Car,
    data: vehicleProducts,
  },
];

// ==================================================
// FORMAT VIDEO TIME
// ==================================================

const formatTime = (time) => {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
};

// ==================================================
// HOME COMPONENT
// ==================================================

const Home = () => {
  const navigate = useNavigate();

  // ==================================================
  // HERO SLIDER STATE
  // ==================================================

  const [heroStep, setHeroStep] = useState(0);
  const [slideDirection, setSlideDirection] = useState("right");

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideDirection((prev) =>
        prev === "right" ? "left" : "right"
      );

      setHeroStep((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // ==================================================
  // VIDEO PLAYER STATE
  // ==================================================

  const videoRef = useRef(null);
  const videoContainerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);

  // ==================================================
  // ALL PRODUCTS FROM SIX CATEGORIES
  // ==================================================

  const allProducts = useMemo(
    () => [
      ...products,
      ...laptopProducts,
      ...accessoryProducts,
      ...audioGamingProducts,
      ...homeApplianceProducts,
      ...vehicleProducts,
    ],
    []
  );

  // ==================================================
  // TRENDING PRODUCTS
  // ==================================================

  const trendingProducts = useMemo(
    () =>
      [...allProducts]
        .sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured)
        )
        .slice(0, 8),
    [allProducts]
  );

  // ==================================================
  // FRESH RECOMMENDATIONS
  // ==================================================

  const freshProducts = useMemo(
    () =>
      [...allProducts]
        .sort(
          (a, b) =>
            Number(b.createdAt) - Number(a.createdAt)
        )
        .slice(0, 8),
    [allProducts]
  );

  // ==================================================
  // POPULAR BRANDS AND SUBCATEGORIES
  // ==================================================

  const popularItems = useMemo(() => {
    const entries = [];

    allProducts.forEach((product) => {
      const category = categories.find((item) =>
        item.data.some((p) => p.id === product.id)
      );

      if (!category) return;

      if (product.subcategory) {
        entries.push({
          label: product.subcategory,
          type: "Subcategory",
          path: category.path,
          count: allProducts.filter(
            (item) => item.subcategory === product.subcategory
          ).length,
        });
      }

      if (product.brand) {
        entries.push({
          label: product.brand,
          type: "Brand",
          path: category.path,
          count: allProducts.filter(
            (item) => item.brand === product.brand
          ).length,
        });
      }
    });

    const uniqueItems = [
      ...new Map(
        entries.map((item) => [item.label, item])
      ).values(),
    ];

    return uniqueItems.slice(0, 15);
  }, [allProducts]);

  // ==================================================
  // PRODUCT DETAILS NAVIGATION
  // ==================================================

  const handleViewDetails = (product) => {
    navigate("/product-details", {
      state: { product },
    });
  };

  // ==================================================
  // VIDEO PLAY / PAUSE
  // ==================================================

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video playback failed:", error);
      }
    } else {
      video.pause();
    }
  };

  // ==================================================
  // VIDEO VOLUME
  // ==================================================

  const handleVolume = (value) => {
    const newVolume = Number(value);

    setVolume(newVolume);
    setIsMuted(newVolume === 0);

    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      videoRef.current.muted = newVolume === 0;
    }
  };

  // ==================================================
  // VIDEO MUTE
  // ==================================================

  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  // ==================================================
  // VIDEO SPEED
  // ==================================================

  const handlePlaybackRate = (value) => {
    const rate = Number(value);

    setPlaybackRate(rate);

    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  // ==================================================
  // VIDEO SEEK
  // ==================================================

  const handleSeek = (value) => {
    const time = Number(value);

    setCurrentTime(time);

    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  // ==================================================
  // VIDEO FULLSCREEN
  // ==================================================

  const handleFullscreen = () => {
    const container = videoContainerRef.current;

    if (!container) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      container.requestFullscreen?.();
    }
  };

  // ==================================================
  // HERO SLIDER NAVIGATION
  // ==================================================

  const previousSlide = () => {
    setSlideDirection("left");

    setHeroStep(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const nextSlide = () => {
    setSlideDirection("right");

    setHeroStep(
      (prev) => (prev + 1) % heroSlides.length
    );
  };

  // ==================================================
  // RETURN JSX
  // ==================================================

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#17223B]">

      {/* ================================================== */}
      {/* HERO SECTION */}
      {/* ================================================== */}

      <section className="px-4 sm:px-6 lg:px-10 pt-7">

        <div className="relative max-w-[1550px] mx-auto h-[430px] lg:h-[500px] rounded-3xl overflow-hidden shadow-xl bg-[#101426]">

          {/* BACKGROUND IMAGE SLIDER */}

          <div className="absolute inset-0 overflow-hidden">

            <img
              key={heroStep}
              src={heroSlides[heroStep]}
              alt="Marketplace products"
              className={`absolute inset-0 w-full h-full object-cover object-center ${slideDirection === "right"
                ? "hero-slide-right"
                : "hero-slide-left"
                }`}
            />

            {/* DARK OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#07182C]/95 via-[#24172F]/75 to-[#24172F]/20" />

            {/* PURPLE PINK GLOW */}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,#C14A9A,transparent_48%)] opacity-50" />

          </div>

          {/* HERO CONTENT */}

          <div className="relative z-10 flex items-center h-full">

            <div className="flex flex-col justify-center px-7 sm:px-10 lg:px-11 py-10 max-w-[570px]">

              <span className="w-fit bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold tracking-wider px-5 py-2.5 rounded-full mb-6">
                BUY & SELL ANYTHING
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.05]">
                Accessories,
                <br />
                Gaming & More
              </h1>

              <p className="text-white/90 text-sm sm:text-base mt-5 max-w-[420px] leading-relaxed">
                From wireless headphones, PS5 & VR headsets to smart
                espresso makers and electric bikes — upgrade your
                lifestyle or turn unused gear into cash.
              </p>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-3 mt-7">

                <button
                  onClick={() => navigate("/accessories")}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white px-6 py-3 rounded-full font-bold text-sm sm:text-base hover:scale-105 transition shadow-lg"
                >
                  Browse Accessories
                  <ArrowRight size={19} />
                </button>

                <button
                  onClick={() => navigate("/sell")}
                  className="bg-white/15 border border-white/30 text-white px-6 py-3 rounded-full font-bold text-sm sm:text-base hover:bg-white/25 transition"
                >
                  Start Selling
                </button>

              </div>

            </div>

          </div>

          {/* LEFT ARROW */}

          <button
            onClick={previousSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/60 text-white p-3 rounded-full transition"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>

          {/* RIGHT ARROW */}

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/60 text-white p-3 rounded-full transition"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>

          {/* SLIDER INDICATORS */}

          <div className="absolute bottom-5 right-8 z-20 flex gap-2">

            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setSlideDirection(
                    index > heroStep ? "right" : "left"
                  );
                  setHeroStep(index);
                }}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${heroStep === index
                  ? "w-8 bg-[#EC3C9C]"
                  : "w-2.5 bg-white/50"
                  }`}
              />
            ))}

          </div>

        </div>

        {/* SLIDER ANIMATIONS */}

        <style>{`
          @keyframes heroFromRight {
            from {
              transform: translateX(100%);
            }
            to {
              transform: translateX(0);
            }
          }

          @keyframes heroFromLeft {
            from {
              transform: translateX(-100%);
            }
            to {
              transform: translateX(0);
            }
          }

          .hero-slide-right {
            animation: heroFromRight 900ms ease-in-out forwards;
          }

          .hero-slide-left {
            animation: heroFromLeft 900ms ease-in-out forwards;
          }
        `}</style>

      </section>

      {/* ================================================== */}
      {/* SHOP BY CATEGORY */}
      {/* ================================================== */}

      <section className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">

        <div className="mb-7">

          <p className="text-sm uppercase tracking-wider font-bold text-[#8938ED]">
            Curated Marketplace • Verified Real Listings
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Shop by Category
          </h2>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">

          {categories.map((category) => {
            const Icon = category.icon;
            const firstProduct = category.data[0];

            return (
              <button
                key={category.name}
                onClick={() => navigate(category.path)}
                className="group bg-white border border-[#E7EBF2] rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >

                <div className="h-[155px] sm:h-[175px] bg-[#F1F2F5] relative flex items-center justify-center p-4">

                  {firstProduct?.image ? (
                    <img
                      src={firstProduct.image}
                      alt={category.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition duration-500"
                    />
                  ) : (
                    <Icon size={55} />
                  )}

                  <span className="absolute top-3 left-3 bg-white/95 rounded-full p-2.5">
                    <Icon size={19} />
                  </span>

                </div>

                <div className="p-4">

                  <h3 className="font-extrabold text-base sm:text-lg">
                    {category.name}
                  </h3>

                  <p className="text-sm text-[#8290A5] mt-1">
                    {category.data.length} listings
                  </p>

                  <p className="text-sm text-[#8938ED] font-bold mt-4">
                    Explore →
                  </p>

                </div>

              </button>
            );
          })}

        </div>

      </section>


      
{/* ================================================== */}
{/* POPULAR BRANDS & SUBCATEGORIES */}
{/* ================================================== */}

<section className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-16">

  <div className="bg-white border border-[#E7EBF2] rounded-2xl p-4 sm:p-8">

    {/* HEADING */}
    <div className="flex items-center justify-between mb-5 sm:mb-7">

      <div>
        <p className="text-xs sm:text-sm font-bold text-[#8938ED] uppercase">
          Discover More
        </p>

        <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold mt-1 sm:mt-2">
          Popular Brands & Subcategories
        </h2>
      </div>

      <Sparkles
        size={22}
        className="text-[#8938ED] shrink-0 sm:w-7 sm:h-7"
      />

    </div>

    {/* POPULAR ITEMS */}
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">

      {popularItems.map((item) => (

        <button
          key={item.label}
          onClick={() => navigate(item.path)}
          className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-[#E7EBF2] bg-[#FAFBFD] hover:border-[#8938ED] hover:bg-purple-50 transition text-left min-w-0"
        >

          {/* ICON */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-white flex items-center justify-center">

            <Tag
              size={20}
              className="text-[#8938ED]"
            />

          </div>

          {/* ITEM DETAILS */}
          <div className="min-w-0">

            <p className="text-sm sm:text-base font-bold truncate">
              {item.label}
            </p>

            <p className="text-xs text-[#8290A5] mt-1">
              {item.count} listings
            </p>

          </div>

        </button>

      ))}

    </div>

  </div>

</section>



      {/* ================================================== */}
      {/* VIDEO PREVIEW */}
      {/* ================================================== */}

      <section className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">

        <div className="mb-7">

          <p className="text-sm font-bold uppercase text-[#EC3C9C]">
            Featured Video Preview
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Watch MAHI Preview
          </h2>

        </div>

        <div
          ref={videoContainerRef}
          className="bg-[#080817] rounded-2xl overflow-hidden shadow-xl"
        >

          {/* VIDEO */}

          <div className="relative bg-black">

            <video
              ref={videoRef}
              className="w-full aspect-video object-contain"
              preload="metadata"
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={(e) =>
                setCurrentTime(e.currentTarget.currentTime)
              }
              onLoadedMetadata={(e) =>
                setDuration(e.currentTarget.duration)
              }
              onEnded={() => setIsPlaying(false)}
            >

              <source
                src="/videos/mahi-preview.mp4"
                type="video/mp4"
              />

              Your browser does not support HTML video.

            </video>

            {/* CENTER PLAY BUTTON */}

            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center hover:scale-110 transition shadow-xl"
                aria-label="Play video"
              >
                <Play size={35} fill="currentColor" />
              </button>
            )}

          </div>

          {/* CUSTOM VIDEO CONTROLS */}

          <div className="p-4 sm:p-5 bg-[#080817] text-white">

            {/* SEEK BAR */}

            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => handleSeek(e.target.value)}
              className="w-full accent-red-500 cursor-pointer"
              aria-label="Video progress"
            />

            <div className="flex flex-wrap items-center gap-4 mt-3">

              {/* PLAY / PAUSE */}

              <button
                onClick={togglePlay}
                className="hover:text-[#EC3C9C] transition"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause size={24} />
                ) : (
                  <Play size={24} fill="currentColor" />
                )}
              </button>

              {/* TIME */}

              <span className="text-sm text-white/80 tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              {/* MUTE */}

              <button
                onClick={toggleMute}
                className="hover:text-[#EC3C9C] transition"
                aria-label="Mute or unmute"
              >
                {isMuted ? (
                  <VolumeX size={22} />
                ) : (
                  <Volume2 size={22} />
                )}
              </button>

              {/* VOLUME */}

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolume(e.target.value)}
                className="w-20 sm:w-28 accent-red-500 cursor-pointer"
                aria-label="Volume"
              />

              <div className="flex-1" />

              {/* PLAYBACK SPEED */}

              <label className="text-sm text-white/80">
                Speed
              </label>

              <select
                value={playbackRate}
                onChange={(e) =>
                  handlePlaybackRate(e.target.value)
                }
                className="bg-[#202033] text-white border border-white/20 rounded-lg px-3 py-2 text-sm outline-none"
                aria-label="Playback speed"
              >
                <option value="0.5">0.5x</option>
                <option value="0.75">0.75x</option>
                <option value="1">1x</option>
                <option value="1.25">1.25x</option>
                <option value="1.5">1.5x</option>
                <option value="1.75">1.75x</option>
                <option value="2">2x</option>
              </select>

              {/* FULLSCREEN */}

              <button
                onClick={handleFullscreen}
                className="hover:text-[#EC3C9C] transition"
                aria-label="Fullscreen"
              >
                <Maximize size={22} />
              </button>

            </div>

          </div>

          {/* VIDEO INFORMATION */}

          <div className="flex flex-wrap justify-between items-center gap-4 px-5 py-4 bg-white">

            <div>

              <h3 className="font-extrabold text-lg text-[#17223B]">
                🎬 MAHI Official Guide — MAHI Official
              </h3>

              <p className="text-sm text-[#8290A5] mt-1">
                Your marketplace for buying and selling everything
              </p>

            </div>

            <div className="flex flex-wrap gap-2">

              {["Tech Lifestyle HD", "Fast Action Preview"].map((tag) => (
                <span
                  key={tag}
                  className="bg-[#F1F4F9] text-[#526078] px-3 py-2 rounded-full text-xs font-bold"
                >
                  {tag}
                </span>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ================================================== */}
      {/* TRENDING PRODUCTS */}
      {/* ================================================== */}

      <section className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">

        <div className="flex justify-between items-end mb-7">

          <div>

            <p className="text-sm font-bold uppercase text-[#8938ED]">
              Marketplace Highlights
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Trending on MAHI
            </h2>

          </div>

          <button
            onClick={() => navigate("/mobiles")}
            className="text-sm sm:text-base font-bold text-[#8938ED] hover:underline"
          >
            View All Mobiles →
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={handleViewDetails}
            />
          ))}

        </div>

      </section>

      {/* ================================================== */}
      {/* SELL YOUR PRODUCT BANNER */}
      {/* ================================================== */}

      <section className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16">

        <div className="rounded-3xl bg-gradient-to-r from-[#8938ED] via-[#EC3C9C] to-[#F59E0B] p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row justify-between items-center gap-7">

          <div>

            <p className="text-sm uppercase tracking-wider font-bold text-white/80">
              Old-style instant listings
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">
              Have a Phone, Laptop, or Gadget to Sell?
            </h2>

            <p className="text-base text-white/90 mt-4 max-w-[650px]">
              Upload your product photo, set your price,
              pick a category, and go live on MAHI in
              under 30 seconds.
            </p>

          </div>

          <button
            onClick={() => navigate("/sell")}
            className="shrink-0 flex items-center gap-3 bg-white text-[#8938ED] px-7 py-5 rounded-full font-extrabold text-base hover:scale-105 transition"
          >
            <PlusCircle size={22} />
            Upload Your Product
          </button>

        </div>

      </section>

      {/* ================================================== */}
      {/* FRESH RECOMMENDATIONS */}
      {/* ================================================== */}

      <section className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 py-16">

        <div className="flex justify-between items-end mb-7">

          <div>

            <p className="text-sm font-bold uppercase text-[#16B98A]">
              Just Listed
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Fresh Recommendations
            </h2>

          </div>

          <button
            onClick={() => navigate("/laptops")}
            className="text-sm sm:text-base font-bold text-[#8938ED] hover:underline"
          >
            Explore Laptops →
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {freshProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={handleViewDetails}
            />
          ))}

        </div>

      </section>

    </div>
  );
};

export default Home;
