
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Watch,
  PlusCircle,
  Search,
  X,
  SlidersHorizontal,
} from "lucide-react";

import ProductCard from "../../Components/ProductCard/ProductCard";
import accessoryProducts from "../../data/accessoryProducts";

const subcategories = [
  { name: "All Accessories", value: "All", count: 12 },
  { name: "Smartwatches", value: "Smartwatches", count: 4 },
  { name: "Chargers & Power", value: "Chargers & Power", count: 4 },
  { name: "Cases & Peripherals", value: "Cases & Peripherals", count: 4 },
];

const Accessories = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [condition, setCondition] = useState("All");
  const [city, setCity] = useState("All");
  const [sort, setSort] = useState("Featured First");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [wishlist, setWishlist] = useState([]);

  const cities = [
    "All",
    ...new Set(accessoryProducts.map((p) => p.city)),
  ];

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    let result = [...accessoryProducts];

    // SUBCATEGORY FILTER
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.subcategory === selectedCategory
      );
    }

    // NAME, MODEL AND BRAND SEARCH
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.model.toLowerCase().includes(search) ||
          p.brand.toLowerCase().includes(search)
      );
    }

    // CONDITION FILTER
    if (condition !== "All") {
      result = result.filter(
        (p) => p.condition === condition
      );
    }

    // CITY FILTER
    if (city !== "All") {
      result = result.filter((p) => p.city === city);
    }

    // PRICE RANGE FILTER
    if (minPrice !== "") {
      result = result.filter(
        (p) => p.price >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (p) => p.price <= Number(maxPrice)
      );
    }

    // SORTING
    switch (sort) {
      case "Newest First":
        result.sort(
          (a, b) => b.createdAt - a.createdAt
        );
        break;

      case "Price: Low to High":
        result.sort((a, b) => a.price - b.price);
        break;

      case "Price: High to Low":
        result.sort((a, b) => b.price - a.price);
        break;

      case "Featured First":
        result.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured)
        );
        break;

      default:
        break;
    }

    return result;
  }, [
    selectedCategory,
    searchTerm,
    condition,
    city,
    minPrice,
    maxPrice,
    sort,
  ]);

  // RESET FILTERS
  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchTerm("");
    setCondition("All");
    setCity("All");
    setSort("Featured First");
    setMinPrice("");
    setMaxPrice("");
  };

  // WISHLIST
  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#EC168C] via-[#F43F9E] to-[#FF9B55] text-white">

        <div className="w-full mx-auto px-5 sm:px-8 lg:px-10 xl:px-20 py-8 md:py-10">

          <div className="flex justify-between items-center gap-5">

            <div>
              <p className="text-[14px] font-semibold text-white/80 mb-2">
                Home / Accessories
              </p>

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Watch size={27} />
                </div>

                <h1 className="text-[42px] md:text-[60px] font-extrabold">
                  Accessories
                </h1>
      
              </div>

              <p className="text-[15px] md:text-[17px] mt-2 text-white/90">
                Smartwatches, GaN Chargers, Keyboards & Storage
                {" "}• 12 active listings
              </p>
            </div>

            <button
  onClick={() => navigate("/sell")}
  className="hidden sm:flex items-center gap-2 bg-white text-[#17223B] px-5 py-3 rounded-full font-bold text-[14px] hover:scale-105 transition"
>
  <PlusCircle size={30} className="text-[#EC3C9C]" />
  Sell in Accessories
</button>

          </div>

        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="w-full mx-auto px-4 md:px-6 lg:px-8 pt-7">

        <div className="bg-white border border-[#DCE3EE] rounded-2xl shadow-sm p-5 md:p-6">

          {/* SUBCATEGORIES */}
          <p className="text-[13px] font-bold text-[#8996AD] tracking-wide mb-3">
            SELECT SUBCATEGORY
          </p>

          <div className="flex items-center gap-2 flex-wrap mb-5">

            {subcategories.map((item) => (
              <button
                key={item.name}
                onClick={() => setSelectedCategory(item.value)}
                className={`px-4 py-2.5 rounded-full text-[14px] font-bold transition-all ${
                  selectedCategory === item.value
                    ? "bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white shadow-md"
                    : "bg-[#F1F4F9] text-[#34435C] hover:bg-[#E8E2F7]"
                }`}
              >
                {item.name} ({item.count})
              </button>
            ))}

          </div>

          <div className="border-t border-[#E8EDF4] pt-5">

            {/* SEARCH AND SELECT FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

              {/* SEARCH */}
              <div className="flex items-center border border-[#DCE3EE] rounded-xl px-3 h-[44px] gap-2 focus-within:border-[#8938ED]">

                <Search size={18} className="text-[#91A0B8] shrink-0" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter within Accessories..."
                  className="w-full min-w-0 outline-none text-[14px] text-[#17223B] placeholder:text-[#98A4B7]"
                />

                {searchTerm && (
                  <button onClick={() => setSearchTerm("")}>
                    <X size={16} className="text-gray-400" />
                  </button>
                )}

              </div>

              {/* CONDITION */}
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="h-[44px] px-3 border border-[#DCE3EE] rounded-xl text-[14px] text-[#17223B] outline-none focus:border-[#8938ED] bg-white"
              >
                <option value="All">Condition: All</option>
                <option value="Brand New">Condition: Brand New</option>
                <option value="Like New">Condition: Like New</option>
                <option value="Mint">Condition: Mint</option>
                <option value="Used">Condition: Used</option>
              </select>

              {/* CITY */}
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-[44px] px-3 border border-[#DCE3EE] rounded-xl text-[14px] text-[#17223B] outline-none focus:border-[#8938ED] bg-white"
              >
                {cities.map((item) => (
                  <option key={item} value={item}>
                    City: {item}
                  </option>
                ))}
              </select>

              {/* SORT */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-[44px] px-3 border border-[#DCE3EE] rounded-xl text-[14px] text-[#17223B] outline-none focus:border-[#8938ED] bg-white"
              >
                <option>Featured First</option>
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>

            </div>

            {/* PRICE RANGE */}
            <div className="flex flex-wrap items-center gap-3 mt-4">

              <span className="text-[14px] font-bold text-[#526078]">
                Price Range:
              </span>

              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min Price (Rs.)"
                className="w-full sm:w-[180px] h-[42px] px-3 border border-[#DCE3EE] rounded-xl text-[14px] outline-none focus:border-[#8938ED]"
              />

              <span className="text-[#8996AD]">to</span>

              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max Price (Rs.)"
                className="w-full sm:w-[180px] h-[42px] px-3 border border-[#DCE3EE] rounded-xl text-[14px] outline-none focus:border-[#8938ED]"
              />

              <button
                onClick={resetFilters}
                className="flex items-center gap-2 text-[14px] font-semibold text-[#EC3C9C] hover:text-[#8938ED] transition"
              >
                <SlidersHorizontal size={16} />
                Reset Filters
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="w-full px-3 sm:px-5 lg:px-6 2xl:px-8 py-7">

        <div className="flex justify-between items-center mb-5">

          <p className="text-[15px] text-[#526078]">
            Showing{" "}
            <span className="font-extrabold text-[#17223B]">
              {filteredProducts.length}
            </span>{" "}
            listings
          </p>

          {wishlist.length > 0 && (
            <p className="text-[14px] text-[#EC3C9C] font-semibold">
              {wishlist.length} Wishlisted
            </p>
          )}

        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onViewDetails={(item) =>
  navigate("/product-details", {
    state: { product: item },
  })
}
                onAddToCart={(item) =>
                  alert(`${item.name} added to cart!`)
                }
              />
            ))}

          </div>

        ) : (

          /* EMPTY STATE */
          <div className="bg-white border border-[#E7EBF2] rounded-2xl py-16 px-5 text-center">

            <Search size={42} className="mx-auto text-[#AAB4C5] mb-4" />

            <h2 className="text-[23px] font-bold text-[#17223B]">
              No products found
            </h2>

            <p className="text-[15px] text-[#8290A5] mt-2">
              Try changing your search or filters.
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 px-6 py-3 rounded-full bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white font-bold text-[14px]"
            >
              Clear All Filters
            </button>

          </div>

        )}

      </section>

    </div>
  );
};

export default Accessories;
