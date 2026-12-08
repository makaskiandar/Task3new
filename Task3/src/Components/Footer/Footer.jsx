
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#030719] text-white mt-16">

      <div className="max-w-[1440px] mx-auto px-6 md:px-[5.5%] pt-14 pb-9">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">

          {/* BRAND */}
          <div>
            <Link to="/" className="text-[32px] font-black tracking-tight">
              <span className="text-white">MA</span>
              <span className="text-[#F04487]">♥</span>
              <span className="text-white">HI</span>
              <span className="text-[#F04487]">.</span>
            </Link>

            <p className="text-[#A1AEC5] text-[15px] leading-[1.8] mt-4 max-w-[280px]">
              MA♥HI is your vibrant all-in-one marketplace to buy and sell
              mobiles, laptops, accessories, gaming gear, home appliances,
              and vehicles with confidence.
            </p>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-[16px] font-bold tracking-wide mb-5">
              CATEGORIES
            </h3>

            <ul className="space-y-3 text-[15px] text-[#A1AEC5]">
              <li><Link to="/mobiles" className="hover:text-[#EC3C9C] transition">Mobiles</Link></li>
              <li><Link to="/laptops" className="hover:text-[#EC3C9C] transition">Laptops</Link></li>
              <li><Link to="/accessories" className="hover:text-[#EC3C9C] transition">Accessories</Link></li>
              <li><Link to="/audio-gaming" className="hover:text-[#EC3C9C] transition">Audio & Gaming</Link></li>
              <li><Link to="/home-appliances" className="hover:text-[#EC3C9C] transition">Home & Appliances</Link></li>
              <li><Link to="/vehicles" className="hover:text-[#EC3C9C] transition">Vehicles & Bikes</Link></li>
            </ul>
          </div>

          {/* QUICK ACTIONS */}
          <div>
            <h3 className="text-[16px] font-bold tracking-wide mb-5">
              QUICK ACTIONS
            </h3>

            <ul className="space-y-3 text-[15px] text-[#A1AEC5]">
              <li><Link to="/" className="hover:text-[#EC3C9C] transition">Home Showcase</Link></li>
              <li><Link to="/sell" className="hover:text-[#EC3C9C] transition">Post a Free Ad / Sell</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#EC3C9C] transition">Saved Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-[#EC3C9C] transition">Shopping Cart</Link></li>
            </ul>
          </div>

          {/* MARKETPLACE PROMISE */}
          <div>
            <h3 className="text-[16px] font-bold tracking-wide mb-5">
              MARKETPLACE PROMISE
            </h3>

            <ul className="space-y-4 text-[15px] text-[#A1AEC5]">

              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#16D6A0] shrink-0"></span>
                100% Free Ad Uploads
              </li>

              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#20C9E8] shrink-0"></span>
                70+ Curated Tech & Lifestyle Listings
              </li>

              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#EC3C9C] shrink-0"></span>
                Verified Sellers & Instant Offers
              </li>

              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F6B928] shrink-0"></span>
                Nationwide Delivery & Local Pickup
              </li>

            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-[#182138] mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 text-[13px] text-[#8290AA]">

          <p>
            © 2026 <span className="text-white font-semibold">MA♥HI</span> Marketplace.
            Crafted with passion for buyers and sellers everywhere.
          </p>

          <p>
            Frontend Marketplace Experience • Single-File Edition
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
