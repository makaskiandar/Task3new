
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Home,
  Smartphone,
  Laptop,
  Headphones,
  House,
  Car,
  Tag,
  PlusCircle,
  Menu,
  X,
} from "lucide-react";

import { useWishlist } from "../../Context/WishlistContext";
import { useCart } from "../../Context/CartContext";

const categories = [
  { name: "All Deals", path: "/deals", icon: Tag },
  { name: "Mobiles", path: "/mobiles", count: 15, icon: Smartphone },
  { name: "Laptops", path: "/laptops", count: 15, icon: Laptop },
  { name: "Accessories", path: "/accessories", count: 12, icon: ShoppingBag },
  { name: "Audio & Gaming", path: "/audio-gaming", count: 10, icon: Headphones },
  { name: "Home & Appliances", path: "/home-appliances", count: 10, icon: House },
  { name: "Vehicles & Bikes", path: "/vehicles", count: 10, icon: Car },
];

const Header = () => {
  const { wishlist } = useWishlist();
  const { cartCount } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm">

      {/* TOP NAVBAR */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5.5%] min-h-[76px] flex items-center justify-between gap-4">

          {/* LOGO */}
          <Link to="/" className="text-[32px] font-black tracking-tight shrink-0">
            <span className="text-[#25336D]">MA</span>
            <span className="text-[#F04487]">♥</span>
            <span className="text-[#25336D]">HI</span>
            <span className="text-[#F04487]">.</span>
          </Link>

          {/* DESKTOP SEARCH */}
          <div className="hidden sm:flex flex-1 max-w-[570px] h-[48px] rounded-full bg-[#F1F4F9] border border-[#E7EBF2] items-center px-4 gap-3">

            <Search size={20} className="text-[#91A0B8] shrink-0" />

            <input
              type="text"
              placeholder="Search iPhone, MacBook, Gaming, Scooters, Accessories..."
              className="flex-1 min-w-0 bg-transparent outline-none text-[15px] text-[#17223B] placeholder:text-[#98A4B7]"
            />

            <button className="bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white text-[14px] font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition">
              Search
            </button>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6 shrink-0">

            <Link
              to="/"
              className="hidden md:flex items-center gap-2 text-[15px] font-semibold text-[#475569] hover:text-[#963BE9] transition"
            >
              <Home size={19} />
              Home
            </Link>

            {/* WISHLIST */}
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative text-[#475569] hover:text-[#F04487] transition"
            >
              <Heart
                size={21}
                fill={wishlist.length > 0 ? "#F04487" : "none"}
                color={wishlist.length > 0 ? "#F04487" : "currentColor"}
              />

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[#F04487] text-white text-[10px] font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative text-[#475569] hover:text-[#963BE9] transition"
            >
              <ShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[#8938ED] text-white text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* SELL BUTTON */}
            <Link
              to="/sell"
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white text-[14px] font-semibold px-5 py-3 rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] transition"
            >
              <PlusCircle size={17} />
              Sell Product
            </Link>

            {/* MOBILE HAMBURGER */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-[#F1F4F9] text-[#25336D]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="sm:hidden px-5 pb-4">
          <div className="flex items-center bg-[#F1F4F9] rounded-full h-12 px-4 gap-3">
            <Search size={19} className="text-[#91A0B8]" />

            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 min-w-0 bg-transparent outline-none text-[15px]"
            />

            <button className="bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white text-[13px] px-5 py-2.5 rounded-full">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP CATEGORY NAVIGATION */}
      <div className="hidden md:flex max-w-[1440px] mx-auto px-5 md:px-[5.5%] min-h-[58px] items-center overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2.5 min-w-max">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <NavLink
                key={category.name}
                to={category.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white shadow-sm"
                      : "bg-[#F1F4F9] text-[#526078] hover:bg-[#E9E5F7]"
                  }`
                }
              >
                <Icon size={16} strokeWidth={2} />
                {category.name}

                {category.count && (
                  <span className="text-[12px] opacity-80">
                    ({category.count})
                  </span>
                )}
              </NavLink>
            );
          })}

        </div>
      </div>

      {/* MOBILE CATEGORY MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg px-5 py-4">

          <div className="flex flex-col gap-2">

            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#526078] font-semibold hover:bg-[#F1F4F9]"
            >
              <Home size={19} />
              Home
            </NavLink>

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <NavLink
                  key={category.name}
                  to={category.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition ${
                      isActive
                        ? "bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white"
                        : "text-[#526078] hover:bg-[#F1F4F9]"
                    }`
                  }
                >
                  <Icon size={19} />
                  {category.name}

                  {category.count && (
                    <span className="ml-auto text-xs opacity-70">
                      ({category.count})
                    </span>
                  )}
                </NavLink>
              );
            })}

            <Link
              to="/sell"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 mt-2 py-3 rounded-full bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white font-bold"
            >
              <PlusCircle size={18} />
              Sell Product
            </Link>

          </div>
        </div>
      )}

      {/* MOBILE HORIZONTAL CATEGORY BAR */}
      <div className="md:hidden border-t border-gray-100 overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2.5 px-5 py-3 w-max">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <NavLink
                key={category.name}
                to={category.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition ${
                    isActive
                      ? "bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white"
                      : "bg-[#F1F4F9] text-[#526078]"
                  }`
                }
              >
                <Icon size={15} />
                {category.name}
              </NavLink>
            );
          })}

        </div>
      </div>

    </header>
  );
};

export default Header;
