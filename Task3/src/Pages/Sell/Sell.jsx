
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ImagePlus,
  Sparkles,
  X,
  MapPin,
  Clock,
  Star,
  ShoppingBag,
  MessageCircle,
  Tag,
  Heart,
  CheckCircle2,
  ChevronRight,
  Send,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "../../Context/CartContext";
import { useWishlist } from "../../Context/WishlistContext";

// ==========================================
// CATEGORIES
// ==========================================

const subcategories = {
  Mobiles: [
    "iPhone",
    "Samsung",
    "Google Pixel",
    "OnePlus",
    "Xiaomi",
    "Other Mobiles",
  ],

  Laptops: [
    "MacBook",
    "HP",
    "Dell",
    "Lenovo",
    "Asus",
    "Gaming Laptops",
    "Other Laptops",
  ],

  Accessories: [
    "Smart Watches",
    "Mobile Accessories",
    "Computer Accessories",
    "Chargers",
    "Other Accessories",
  ],

  "Audio & Gaming": [
    "Headphones",
    "Earbuds",
    "PlayStation",
    "Xbox",
    "Gaming Accessories",
    "Speakers",
    "Other",
  ],

  "Home & Appliances": [
    "Kitchen Appliances",
    "Home Appliances",
    "Furniture",
    "Electronics",
    "Other",
  ],

  "Vehicles & Bikes": [
    "Cars",
    "Motorcycles",
    "Bicycles",
    "Electric Bikes",
    "Scooters",
    "Other Vehicles",
  ],
};

const inputClass =
  "w-full h-[54px] px-4 rounded-xl border border-[#E1E4EA] bg-white text-[15px] text-[#263247] outline-none transition focus:border-[#A044E9] focus:ring-2 focus:ring-purple-100 placeholder:text-[#A0A5AE]";

const labelClass =
  "block text-[14px] font-bold text-[#263247] mb-2";

// ==========================================
// MAIN COMPONENT
// ==========================================

const Sell = () => {
  const navigate = useNavigate();

  // EXISTING CART AND WISHLIST CONTEXTS
  const { addToCart } = useCart();

  const { toggleWishlist, isWishlisted } = useWishlist();

  // FORM STATES
  const [selectedCategory, setSelectedCategory] = useState("Mobiles");
  const [selectedSubcategory, setSelectedSubcategory] = useState("iPhone");

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const [form, setForm] = useState({
    title: "",
    price: "",
    condition: "Brand New",
    city: "Lahore",
    seller: "",
    specs: "",
    description: "",
  });

  // PUBLISHED LISTING
  const [listing, setListing] = useState(null);

  // CART FEEDBACK
  const [cartMessage, setCartMessage] = useState("");

  // CHAT STATES
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "seller",
      text: "Hello! Thanks for your interest. Yes, the product is available. How can I help you?",
    },
  ]);

  // OFFER STATES
  const [showOffer, setShowOffer] = useState(false);
  const [offerPrice, setOfferPrice] = useState("");
  const [offerSent, setOfferSent] = useState(false);
  const [offerError, setOfferError] = useState("");

  // ==========================================
  // FORM HANDLERS
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // IMAGE UPLOAD
  // FileReader creates a data URL so the image can also
  // be saved in your existing cart and wishlist localStorage.

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select a JPG, PNG, or WebP image.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(file);
      setPhotoPreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setPhotoPreview("");
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;

    setSelectedCategory(category);
    setSelectedSubcategory(subcategories[category][0]);
  };

  // ==========================================
  // PUBLISH PRODUCT
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    
const newListing = {
  id: `mahi-user-${Date.now()}`,

  name: form.title,
  title: form.title,

  price: Number(form.price),

  image: photoPreview,
  img: photoPreview,
  imageUrl: photoPreview,

  category: selectedCategory,
  subcategory: selectedSubcategory,

  condition: form.condition,
  badge: form.condition,

  city: form.city,
  location: form.city,

  seller: form.seller,

  specs: form.specs,
  specsList: form.specs
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean),

  description: form.description,

  posted: "Just now",
  rating: 0,

  quantity: 1,
};


    setListing(newListing);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = () => {
    addToCart(listing);

    setCartMessage("Product successfully added to your cart!");

    setTimeout(() => {
      setCartMessage("");
    }, 3500);
  };

  // ==========================================
  // WISHLIST
  // ==========================================

  const handleWishlist = () => {
    toggleWishlist(listing);
  };

  // ==========================================
  // CHAT WITH SELLER
  // ==========================================

  const handleSendMessage = (e) => {
    e.preventDefault();

    const userMessage = chatInput.trim();

    if (!userMessage) return;

    const lowerMessage = userMessage.toLowerCase();

    let reply =
      "Thank you for your message! Yes, the product is available. Please let me know if you need any more information.";

    if (
      lowerMessage.includes("price") ||
      lowerMessage.includes("discount")
    ) {
      reply = `The listed price is Rs. ${Number(
        listing.price
      ).toLocaleString("en-PK")}. You can also use the Make Offer option to suggest your price!`;
    } else if (
      lowerMessage.includes("available") ||
      lowerMessage.includes("stock")
    ) {
      reply =
        "Yes! The product is currently available. Let me know if you are interested.";
    } else if (
      lowerMessage.includes("delivery") ||
      lowerMessage.includes("shipping")
    ) {
      reply =
        "We can discuss the delivery arrangements. Please share your preferred location.";
    } else if (
      lowerMessage.includes("condition") ||
      lowerMessage.includes("original")
    ) {
      reply = `The listed condition is ${listing.condition}. You can ask me anything else about the product!`;
    } else if (
      lowerMessage.includes("hello") ||
      lowerMessage.includes("hi")
    ) {
      reply =
        "Hello! Welcome. Thanks for contacting me about this product. How can I help you?";
    }

    setMessages((prev) => [
      ...prev,
      {
        sender: "buyer",
        text: userMessage,
      },
    ]);

    setChatInput("");

    // Automated seller response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "seller",
          text: reply,
        },
      ]);
    }, 700);
  };

  // ==========================================
  // MAKE AN OFFER
  // ==========================================

  const handleSendOffer = () => {
    const price = Number(offerPrice);

    if (!price || price <= 0) {
      setOfferError("Please enter a valid offer price.");
      return;
    }

    setOfferError("");
    setOfferSent(true);
  };

  // ==========================================
  // PRODUCT DETAILS PAGE
  // ==========================================

  if (listing) {
    return (
      <main className="min-h-screen bg-[#FAFAFA] px-4 sm:px-6 py-7 sm:py-9">

        <div className="max-w-[1280px] mx-auto">

          {/* BREADCRUMB */}

          <div className="flex items-center gap-2 text-[13px] sm:text-[14px] text-[#64748B] mb-6 flex-wrap">

            <button
              onClick={() => navigate("/")}
              className="hover:text-purple-600"
            >
              Home
            </button>

            <ChevronRight size={15} />

            <span>{listing.category}</span>

            <ChevronRight size={15} />

            <span className="font-semibold text-[#263247]">
              {listing.title}
            </span>

          </div>

          {/* PRODUCT DETAILS GRID */}

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.85fr] gap-6 lg:gap-7">

            {/* LEFT SIDE */}

            <div className="space-y-5">

              {/* PRODUCT IMAGE */}

              <div className="bg-white border border-[#E8E8E8] rounded-[20px] overflow-hidden shadow-sm">

                <div className="h-[350px] sm:h-[460px] lg:h-[500px] bg-white flex items-center justify-center p-5 sm:p-8">

                  {listing.image ? (
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-[#A0A5AE] gap-4">
                      <ImagePlus size={65} strokeWidth={1.3} />
                      <p className="text-lg font-semibold">
                        Product image not provided
                      </p>
                    </div>
                  )}

                </div>

                <div className="h-[12px] bg-[#070B1C]" />

              </div>

              {/* SPECIFICATIONS */}

              <div className="bg-white border border-[#E8E8E8] rounded-[18px] p-6 sm:p-7 shadow-sm">

                <h2 className="text-[21px] sm:text-[23px] font-extrabold text-[#111827] mb-5">
                  Specifications & Highlights
                </h2>

                {listing.specsList.length > 0 ? (
                  <div className="flex flex-wrap gap-3 mb-7">

                    {listing.specsList.map((spec, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-[#F8FAFC] px-4 py-3 rounded-xl text-[14px] text-[#344054]"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-[#36B99A] shrink-0"
                        />
                        {spec}
                      </div>
                    ))}

                  </div>
                ) : (
                  <p className="text-[14px] text-gray-400 mb-6">
                    No specifications added.
                  </p>
                )}

                <div className="border-t border-gray-100 pt-5">

                  <h3 className="text-[15px] font-extrabold text-[#263247] mb-3">
                    DESCRIPTION
                  </h3>

                  <p className="text-[15px] leading-7 text-[#64748B] whitespace-pre-wrap">
                    {listing.description}
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="space-y-5">

              {/* PRODUCT INFORMATION */}

              <div className="bg-white border border-[#E8E8E8] rounded-[20px] p-6 sm:p-7 shadow-md">

                <div className="flex justify-between items-center gap-3 mb-4 flex-wrap">

                  <span className="px-3 py-1.5 rounded-full bg-[#F5F0FF] border border-[#E8DFFF] text-[#8138CE] text-[12px] font-bold">
                    {listing.subcategory}
                  </span>

                  <span className="px-3 py-1.5 rounded-full bg-[#D9F9EC] text-[#13865E] text-[12px] font-bold">
                    {listing.condition}
                  </span>

                </div>

                <h1 className="text-[27px] sm:text-[32px] font-extrabold text-[#111827] leading-tight break-words">
                  {listing.title}
                </h1>

                <p className="text-[28px] sm:text-[32px] font-extrabold bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] bg-clip-text text-transparent mt-4">
                  Rs. {Number(listing.price).toLocaleString("en-PK")}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-[13px] text-[#64748B]">

                  <span className="flex items-center gap-1.5">
                    <MapPin size={15} className="text-[#E85A85]" />
                    {listing.city}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Clock size={15} className="text-[#8B5CF6]" />
                    Just now
                  </span>

                  <span className="flex items-center gap-1.5 text-[#E5A000] font-bold">
                    <Star size={15} fill="#E5A000" />
                    New Listing
                  </span>

                </div>

                <div className="border-t border-gray-100 my-5" />

                {/* CART FEEDBACK */}

                {cartMessage && (
                  <div className="mb-4 rounded-xl bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-[13px] font-semibold flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    {cartMessage}
                  </div>
                )}

                {/* ADD TO CART */}

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full h-[54px] rounded-xl bg-gradient-to-r from-[#8938ED] via-[#D936B2] to-[#F15B38] text-white font-extrabold text-[16px] flex items-center justify-center gap-2 shadow-lg shadow-pink-100 hover:scale-[1.01] transition"
                >
                  <ShoppingBag size={19} />
                  Add to Cart
                </button>

                {/* CHAT AND OFFER */}

                <div className="grid grid-cols-2 gap-3 mt-3">

                  <button
                    type="button"
                    onClick={() => setShowChat(true)}
                    className="h-[50px] rounded-xl bg-[#10172B] text-white font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-[#202B47] transition"
                  >
                    <MessageCircle size={17} />
                    Chat Seller
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowOffer(true);
                      setOfferSent(false);
                      setOfferError("");
                      setOfferPrice("");
                    }}
                    className="h-[50px] rounded-xl bg-[#F6F1FF] text-[#8438D9] font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-[#EEE4FF] transition"
                  >
                    <Tag size={17} />
                    Make Offer
                  </button>

                </div>

                {/* WISHLIST */}

                <button
                  type="button"
                  onClick={handleWishlist}
                  className="w-full h-[50px] rounded-xl border border-[#E5E7EB] mt-3 text-[#344054] font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                >
                  <Heart
                    size={18}
                    fill={isWishlisted(listing.id) ? "#EF4777" : "none"}
                    color="#EF4777"
                  />

                  {isWishlisted(listing.id)
                    ? "Saved to Wishlist"
                    : "Save to Wishlist"}

                </button>

              </div>

              {/* SELLER INFORMATION */}

              <div className="bg-white border border-[#E8E8E8] rounded-[18px] p-5 sm:p-6 shadow-sm flex items-center gap-4">

                <div className="w-[58px] h-[58px] shrink-0 rounded-2xl bg-gradient-to-br from-[#8938ED] to-[#EC3C9C] text-white flex items-center justify-center text-[24px] font-extrabold">
                  {listing.seller.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">

                  <p className="text-[12px] font-bold text-[#94A3B8]">
                    MA♥HI SELLER
                  </p>

                  <h3 className="text-[17px] font-extrabold text-[#172033] mt-1 break-words">
                    {listing.seller}
                  </h3>

                  <p className="text-[12px] font-semibold text-[#159B78] mt-1">
                    {listing.city}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* BACK TO EDIT */}

          <div className="mt-7">

            <button
              type="button"
              onClick={() => {
                setListing(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10172B] text-white text-[14px] font-bold hover:bg-[#263247] transition"
            >
              <ArrowLeft size={17} />
              Back to Edit Listing
            </button>

          </div>

        </div>

        {/* =====================================
            CHAT POPUP
        ===================================== */}

        {showChat && (
          <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-[460px] rounded-2xl shadow-2xl overflow-hidden">

              {/* CHAT HEADER */}

              <div className="bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] p-5 text-white flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center font-extrabold text-lg">
                    {listing.seller.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2 className="text-[19px] font-extrabold">
                      Chat with Seller
                    </h2>

                    <p className="text-[12px] text-white/80">
                      {listing.seller} • Online
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => setShowChat(false)}
                  className="hover:bg-white/20 rounded-full p-2"
                >
                  <X size={22} />
                </button>

              </div>

              {/* CHAT MESSAGES */}

              <div className="h-[350px] overflow-y-auto p-4 space-y-4 bg-[#F8F8FC]">

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.sender === "buyer"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
                        message.sender === "buyer"
                          ? "bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white rounded-br-none"
                          : "bg-white border border-gray-100 text-[#263247] rounded-bl-none shadow-sm"
                      }`}
                    >
                      {message.text}
                    </div>

                  </div>
                ))}

              </div>

              {/* MESSAGE INPUT */}

              <form
                onSubmit={handleSendMessage}
                className="p-4 flex gap-2 border-t border-gray-100"
              >

                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 min-w-0 border border-gray-200 rounded-full px-4 py-3 text-[14px] outline-none focus:border-purple-500"
                />

                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white flex items-center justify-center disabled:opacity-50"
                >
                  <Send size={18} />
                </button>

              </form>

            </div>

          </div>
        )}

        {/* =====================================
            MAKE OFFER POPUP
        ===================================== */}

        {showOffer && (
          <div className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-[430px] rounded-2xl p-6 sm:p-7 shadow-2xl">

              {!offerSent ? (
                <>

                  <div className="flex justify-between items-center mb-6">

                    <h2 className="text-[24px] font-extrabold text-[#172033]">
                      Make an Offer
                    </h2>

                    <button
                      type="button"
                      onClick={() => setShowOffer(false)}
                      className="p-2 rounded-full hover:bg-gray-100"
                    >
                      <X size={22} className="text-gray-500" />
                    </button>

                  </div>

                  <div className="bg-[#F8F5FF] rounded-xl p-4 mb-6">

                    <p className="text-[13px] font-semibold text-gray-500">
                      Product
                    </p>

                    <p className="text-[16px] font-extrabold text-[#263247] mt-1">
                      {listing.title}
                    </p>

                    <p className="text-[23px] font-extrabold text-purple-600 mt-2">
                      Rs. {Number(listing.price).toLocaleString("en-PK")}
                    </p>

                  </div>

                  <label className="block text-[14px] font-bold text-[#263247] mb-2">
                    Enter Your Offer Price (Rs.)
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={offerPrice}
                    onChange={(e) => {
                      setOfferPrice(e.target.value);
                      setOfferError("");
                    }}
                    placeholder="Enter your price"
                    className="w-full h-[56px] border border-gray-200 rounded-xl px-4 text-[18px] outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />

                  {offerError && (
                    <p className="text-red-500 text-[13px] mt-2">
                      {offerError}
                    </p>
                  )}

                  <div className="flex gap-3 mt-6">

                    <button
                      type="button"
                      onClick={() => setShowOffer(false)}
                      className="flex-1 py-3.5 rounded-xl bg-gray-100 text-[#344054] font-bold"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleSendOffer}
                      className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white font-bold"
                    >
                      Send Offer
                    </button>

                  </div>

                </>
              ) : (

                // OFFER SUCCESS

                <div className="text-center py-5">

                  <div className="w-[75px] h-[75px] mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle2 size={42} className="text-green-600" />
                  </div>

                  <h2 className="text-[27px] font-extrabold text-[#172033]">
                    Offer Sent!
                  </h2>

                  <p className="text-[14px] text-gray-500 mt-3">
                    Your offer of
                  </p>

                  <p className="text-[28px] font-extrabold text-purple-600 mt-2">
                    Rs. {Number(offerPrice).toLocaleString("en-PK")}
                  </p>

                  <p className="text-[14px] text-gray-500 mt-3 leading-relaxed">
                    Your offer has been submitted successfully.
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowOffer(false)}
                    className="w-full mt-7 py-3.5 rounded-xl bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white font-bold"
                  >
                    Done
                  </button>

                </div>

              )}

            </div>

          </div>
        )}

      </main>
    );
  }

  // ==========================================
  // SELL PRODUCT FORM
  // ==========================================

  return (
    <main className="min-h-[calc(100vh-130px)] bg-[#FAFAFA] px-4 sm:px-6 py-10 sm:py-12">

      <div className="max-w-[760px] mx-auto">

        {/* SELLER BANNER */}

        <div className="rounded-[22px] bg-gradient-to-r from-[#8438ED] via-[#E33A9D] to-[#F49B08] p-7 sm:p-9 text-white shadow-lg mb-7">

          <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-[12px] font-extrabold tracking-wide mb-3">
            MAHI SELLER STUDIO
          </span>

          <h1 className="text-[32px] sm:text-[38px] font-extrabold leading-tight">
            Post Your Product Ad
          </h1>

          <p className="text-[15px] sm:text-[16px] text-white/95 mt-3 leading-relaxed">
            Upload a photo, choose a category and subcategory,
            and publish live to the MA♥HI marketplace immediately.
          </p>

        </div>

        {/* SELL FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[22px] border border-[#ECECEC] shadow-md p-6 sm:p-9"
        >

          {/* PHOTO UPLOAD */}

          <div className="mb-7">

            <label className={labelClass}>
              Product Photo (Optional — auto-artwork if skipped)
            </label>

            <div className="relative min-h-[135px] border border-dashed border-[#C9C4D8] rounded-2xl bg-[#FCFBFE] p-4 sm:p-5 flex items-center gap-5">

              <div className="w-[125px] sm:w-[145px] h-[100px] shrink-0 rounded-xl bg-[#E8EDF3] flex items-center justify-center overflow-hidden">

                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Product preview"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ImagePlus size={36} className="text-[#94A3B8]" />
                )}

              </div>

              <div className="flex flex-col items-start min-w-0">

                <label className="cursor-pointer bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white text-[14px] font-bold px-5 py-3 rounded-full hover:opacity-90 transition">

                  Choose File

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                </label>

                <p className="text-[14px] text-[#64748B] mt-2 break-all">
                  {photo ? photo.name : "No file chosen"}
                </p>

                <p className="text-[12px] text-[#87909E] mt-1">
                  JPG, PNG, or WebP.
                </p>

              </div>

              {photoPreview && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm text-gray-500 hover:text-red-500"
                >
                  <X size={18} />
                </button>
              )}

            </div>

          </div>

          {/* PRODUCT TITLE */}

          <div className="mb-6">

            <label className={labelClass}>
              Product Title *
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleInputChange}
              required
              placeholder="e.g., iPhone 15 Pro Max 256GB Box Pack"
              className={inputClass}
            />

          </div>

          {/* CATEGORY AND SUBCATEGORY */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

            <div>

              <label className={labelClass}>
                Category *
              </label>

              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className={inputClass}
                required
              >
                {Object.keys(subcategories).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

            </div>

            <div>

              <label className={labelClass}>
                Subcategory *
              </label>

              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className={inputClass}
                required
              >
                {subcategories[selectedCategory].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

          {/* PRICE, CONDITION AND CITY */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

            <div>

              <label className={labelClass}>
                Price (Rs.) *
              </label>

              <input
                name="price"
                type="number"
                min="1"
                value={form.price}
                onChange={handleInputChange}
                required
                placeholder="125000"
                className={inputClass}
              />

            </div>

            <div>

              <label className={labelClass}>
                Condition *
              </label>

              <select
                name="condition"
                value={form.condition}
                onChange={handleInputChange}
                className={inputClass}
                required
              >
                <option>Brand New</option>
                <option>Like New</option>
                <option>Excellent</option>
                <option>Good</option>
                <option>Fair</option>
                <option>Used</option>
              </select>

            </div>

            <div>

              <label className={labelClass}>
                City *
              </label>

              <input
                name="city"
                value={form.city}
                onChange={handleInputChange}
                required
                placeholder="Your city"
                className={inputClass}
              />

            </div>

          </div>

          {/* SELLER AND SPECS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

            <div>

              <label className={labelClass}>
                Your Name / Shop Name *
              </label>

              <input
                name="seller"
                value={form.seller}
                onChange={handleInputChange}
                required
                placeholder="e.g., Ali Tech Store"
                className={inputClass}
              />

            </div>

            <div>

              <label className={labelClass}>
                Key Specs (comma separated)
              </label>

              <input
                name="specs"
                value={form.specs}
                onChange={handleInputChange}
                placeholder="256GB, Official Warranty, Box Pack"
                className={inputClass}
              />

            </div>

          </div>

          {/* DESCRIPTION */}

          <div className="mb-8">

            <label className={labelClass}>
              Description *
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleInputChange}
              required
              rows={4}
              placeholder="Share condition details, accessories included, and pickup/delivery options..."
              className="w-full min-h-[115px] px-4 py-4 rounded-xl border border-[#E1E4EA] bg-white text-[15px] text-[#263247] outline-none focus:border-[#A044E9] focus:ring-2 focus:ring-purple-100 placeholder:text-[#A0A5AE] resize-y"
            />

          </div>

          {/* FORM BUTTONS */}

          <div className="flex flex-wrap justify-end items-center gap-4">

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-7 py-4 rounded-xl bg-[#F1F4F8] text-[#344054] text-[15px] font-bold hover:bg-[#E6EAF0] transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#8938ED] via-[#D936B2] to-[#F15B38] text-white text-[15px] font-extrabold shadow-lg shadow-pink-100 hover:scale-[1.02] transition"
            >
              <Sparkles size={19} />
              Publish Listing Now
            </button>

          </div>

        </form>

      </div>

    </main>
  );
};

export default Sell;
