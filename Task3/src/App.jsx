import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/Mainlayout/Mainlayout";
import Home from "./Pages/Home/Home";
import Mobiles from "./Pages/Mobiles/Mobiles";
import Laptops from "./Pages/Laptops/Laptops";
import Accessories from "./Pages/Accessories/Accessories";
import AudioGaming from "./Pages/AudioGaming/AudioGaming";
import HomeAppliances from "./Pages/HomeAppliances/HomeAppliances";
import Vehicles from "./Pages/Vehicles/Vehicles";
import Wishlist from "./Pages/Wishlist/Wishlist";
import Cart from "./Pages/Cart/Cart";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Sell from "./Pages/Sell/Sell";
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/mobiles" element={<Mobiles />} />
        <Route path="/laptops" element={<Laptops />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/audio-gaming" element={<AudioGaming />} />
        <Route path="/home-appliances" element={<HomeAppliances />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/deals" element={<Home />} />
        <Route path="/sell" element={<Sell />} />
      </Route>
    </Routes>
  );
}

export default App;
