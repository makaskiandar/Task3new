
import {
  Heart,
  ShoppingCart,
  MapPin,
  Star,
} from "lucide-react";

import { useWishlist } from "../../Context/WishlistContext";
import { useCart } from "../../Context/CartContext";

const ProductCard = ({
  product,
  onViewDetails,
}) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();

  const isFavorite = isWishlisted(product.id);

  return (
    <div className="bg-white border border-[#E7EBF2] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">

      {/* IMAGE SECTION */}
      <div className="relative h-[230px] sm:h-[250px] bg-[#F1F1F1] overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* PRODUCT BADGE */}
        {product.badge && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[12px] font-bold text-white ${
              product.badge === "Brand New"
                ? "bg-[#16B98A]"
                : product.badge === "Like New"
                ? "bg-[#12B9E8]"
                : product.badge === "Mint"
                ? "bg-[#9960F5]"
                : "bg-[#F5A000]"
            }`}
          >
            {product.badge}
          </span>
        )}

      </div>

      {/* PRODUCT INFORMATION */}
      <div className="p-4">

        {/* CATEGORY & RATING */}
        <div className="flex justify-between items-center mb-2">

          <span className="text-[12px] font-bold uppercase tracking-wide text-[#963BE9]">
            {product.category}
          </span>

          <span className="flex items-center gap-1 text-[12px] font-semibold text-[#F59E0B]">
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>

        </div>

        {/* NAME */}
        <h3 className="text-[16px] font-bold text-[#17223B] leading-snug line-clamp-2 min-h-[44px]">
          {product.name}
        </h3>

        {/* PRICE */}
        <p className="text-[19px] font-extrabold text-[#030719] mt-2">
          Rs. {Number(product.price).toLocaleString("en-PK")}
        </p>

        {/* LOCATION & TIME */}
        <div className="flex justify-between items-center mt-3 mb-4 gap-2">

          <span className="flex items-center gap-1 text-[12px] text-[#8290A5]">
            <MapPin size={13} className="text-[#F04487]" />
            {product.location}
          </span>

          <span className="text-[12px] text-[#8290A5] whitespace-nowrap">
            {product.posted}
          </span>

        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => onViewDetails?.(product)}
            className="flex-1 bg-[#10182D] text-white text-[13px] font-bold py-3 rounded-lg hover:bg-[#25336D] transition"
          >
            View Details
          </button>

          {/* ADD TO CART */}
          <button
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#F5F0FF] text-[#8938ED] hover:bg-[#8938ED] hover:text-white transition"
          >
            <ShoppingCart size={17} />
          </button>

          {/* WISHLIST HEART */}
          <button
            onClick={() => toggleWishlist(product)}
            aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
            className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-lg transition ${
              isFavorite
                ? "bg-[#F04487] text-white"
                : "bg-[#FFF1F4] text-[#F04487] hover:bg-[#F04487] hover:text-white"
            }`}
          >
            <Heart
              size={17}
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;
