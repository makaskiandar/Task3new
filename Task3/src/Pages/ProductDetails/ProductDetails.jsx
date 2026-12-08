
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Package,
} from "lucide-react";
import audioGamingProducts from "../../data/audioGamingProducts";
import homeApplianceProducts from "../../data/homeApplianceProducts";
import { useCart } from "../../Context/CartContext";
import { useWishlist } from "../../Context/WishlistContext";
import products from "../../data/products";
import laptopProducts from "../../data/laptopProducts";
import accessoryProducts from "../../data/accessoryProducts";
import ProductCard from "../../Components/ProductCard/ProductCard";
import vehicleProducts from "../../data/vehicleProducts";
const ProductDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const product = state?.product;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product?.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-[#25336D] text-white px-6 py-3 rounded-lg"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const isFavorite = isWishlisted(product.id);

const productCollections = {
  Mobiles: products,
  Laptops: laptopProducts,
  Accessories: accessoryProducts,
  "Audio & Gaming": audioGamingProducts,
  "Home & Appliances": homeApplianceProducts,
  "Vehicles & Bikes": vehicleProducts,
};

const collectionEntry = Object.entries(productCollections).find(
  ([, collection]) =>
    collection.some((item) => item.id === product.id)
);

const currentCollection = collectionEntry
  ? collectionEntry[1]
  : products;

const relatedProducts = currentCollection
  .filter((item) => item.id !== product.id)
  .slice(0, 4);

const sectionTitle = collectionEntry
  ? `More ${collectionEntry[0]}`
  : "More Products";

  const handleViewDetails = (selectedProduct) => {
    navigate("/product-details", {
      state: { product: selectedProduct },
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 sm:px-8 lg:px-16 py-8">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#526078] font-semibold mb-7 hover:text-[#25336D]"
      >
        <ArrowLeft size={19} />
        Back to Products
      </button>

      {/* MAIN PRODUCT */}
      <div className="max-w-[1250px] mx-auto bg-white rounded-2xl border border-[#E7EBF2] shadow-sm overflow-hidden">

        <div className="grid grid-cols-1 md:grid-cols-2">

          <div className="bg-[#F1F3F8] p-5 md:p-10 flex items-center justify-center relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[500px] object-contain rounded-xl"
            />

            <span className="absolute top-7 left-7 bg-[#16B98A] text-white px-4 py-2 rounded-full text-sm font-bold">
              {product.condition}
            </span>
          </div>

          <div className="p-6 md:p-10">

            <p className="text-[#8938ED] uppercase tracking-wider text-sm font-bold">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#17223B] mt-3 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4 text-[#F59E0B]">
              <Star size={19} fill="currentColor" />
              <span className="font-bold">{product.rating}</span>
              <span className="text-[#8290A5] text-sm">Product Rating</span>
            </div>

            <p className="text-3xl font-extrabold text-[#17223B] mt-7">
              Rs. {Number(product.price).toLocaleString("en-PK")}
            </p>

            <div className="border-t border-b border-[#E7EBF2] py-6 mt-7 space-y-5">

              <div className="flex items-center gap-3">
                <Package className="text-[#8938ED]" />
                <div>
                  <p className="text-xs text-[#8290A5]">Brand / Model</p>
                  <p className="font-bold text-[#17223B]">
                    {product.brand} / {product.model}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-[#F04487]" />
                <div>
                  <p className="text-xs text-[#8290A5]">Location</p>
                  <p className="font-bold text-[#17223B]">
                    {product.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#16B98A]" />
                <div>
                  <p className="text-xs text-[#8290A5]">Product Condition</p>
                  <p className="font-bold text-[#17223B]">
                    {product.condition}
                  </p>
                </div>
              </div>

            </div>

            <p className="text-sm text-[#8290A5] mt-5">
              Listed {product.posted}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">

              <button
                onClick={() => addToCart(product)}
                className="flex-1 flex items-center justify-center gap-2 bg-[#25336D] text-white py-4 rounded-xl font-bold hover:bg-[#17234F] transition"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`px-6 py-4 rounded-xl border transition ${
                  isFavorite
                    ? "bg-[#F04487] text-white border-[#F04487]"
                    : "bg-[#FFF1F4] text-[#F04487] border-[#FCE0EA]"
                }`}
              >
                <Heart
                  size={21}
                  fill={isFavorite ? "currentColor" : "none"}
                />
              </button>

            </div>

          </div>
        </div>
      </div>

      {/* MORE MOBILES */}
      <section className="max-w-[1250px] mx-auto mt-16 mb-10">

        <div className="flex justify-between items-center mb-7">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#8938ED]">
              You might also like
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#17223B] mt-2">
{sectionTitle}            </h2>
          </div>

          <button
            onClick={() => navigate("/mobiles")}
            className="text-[#8938ED] font-bold text-sm hover:underline"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

      </section>

    </div>
  );
};

export default ProductDetails;
