
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";

import ProductCard from "../../Components/ProductCard/ProductCard";
import { useWishlist } from "../../Context/WishlistContext";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#FAFAFA]">

      <section className="w-full px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center gap-2 mb-7">

          <h1 className="text-[30px] md:text-[34px] font-extrabold text-[#10182D]">
            Saved Wishlist ({wishlist.length})
          </h1>

          <Heart
            size={25}
            fill="#F04487"
            color="#F04487"
          />

        </div>

        {wishlist.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="flex flex-col items-center justify-center text-center bg-white border border-[#E7EBF2] rounded-2xl py-20 px-5">

            <div className="w-20 h-20 rounded-full bg-[#FFF1F4] flex items-center justify-center mb-5">
              <Heart size={35} color="#F04487" />
            </div>

            <h2 className="text-[24px] font-bold text-[#17223B]">
              Your wishlist is empty
            </h2>

            <p className="text-[15px] text-[#8290A5] mt-2 mb-6">
              Save your favorite products and find them here.
            </p>

            <Link
              to="/mobiles"
              className="flex items-center gap-2 bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white px-6 py-3 rounded-full font-bold text-[14px] hover:opacity-90 transition"
            >
              <ShoppingBag size={17} />
              Explore Products
            </Link>

          </div>

        )}

      </section>

    </div>
  );
};

export default Wishlist;
