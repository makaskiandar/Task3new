
import {
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    MapPin,
    ArrowRight,
    CheckCircle2,
    X,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../Context/CartContext";

const Cart = () => {
    const {
        cart,
        cartCount,
        cartTotal,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    const [showConfirmation, setShowConfirmation] = useState(false);
    const [orderedItems, setOrderedItems] = useState(0);

    const navigate = useNavigate();

    const handlePlaceOrder = () => {
        setOrderedItems(cartCount);
        setShowConfirmation(true);
    };

    const handleContinueBrowsing = () => {
        clearCart();
        setShowConfirmation(false);
        navigate("/mobiles");
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA]">

            <div className="max-w-[1200px] mx-auto px-5 py-10">

                {/* PAGE TITLE */}
                <h1 className="text-[30px] md:text-[34px] font-extrabold text-[#10182D] mb-6">
                    Your MA♥HI Cart
                </h1>

                {cart.length === 0 ? (

                    /* EMPTY CART */
                    <div className="bg-white border border-[#E7EBF2] rounded-2xl py-20 px-5 text-center">

                        <ShoppingBag size={55} className="mx-auto text-[#8938ED] mb-5" />

                        <h2 className="text-[25px] font-bold text-[#10182D]">
                            Your cart is empty
                        </h2>

                        <p className="text-[15px] text-[#8290A5] mt-2 mb-6">
                            Looks like you haven't added anything yet!
                        </p>

                        <Link
                            to="/mobiles"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#8938ED] to-[#EC3C9C] text-white px-7 py-3 rounded-full font-bold"
                        >
                            Explore Products
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">

                        {/* CART PRODUCTS */}
                        <div className="flex flex-col gap-3">

                            {cart.map((item) => (

                                <div
                                    key={item.id}
                                    className="bg-white border border-[#E7EBF2] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                                >

                                    {/* PRODUCT IMAGE */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full sm:w-24 h-36 sm:h-24 object-cover rounded-xl bg-[#F1F1F1]"
                                    />

                                    {/* PRODUCT DETAILS */}
                                    <div className="flex-1 min-w-0">

                                        <h3 className="text-[16px] font-bold text-[#10182D]">
                                            {item.name}
                                        </h3>

                                        <p className="text-[13px] text-[#8290A5] mt-1">
                                            {item.category}
                                            {item.location && ` • ${item.location}`}
                                        </p>

                                        <p className="text-[19px] font-extrabold text-[#8938ED] mt-2">
                                            Rs. {Number(item.price).toLocaleString("en-PK")}
                                        </p>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="flex items-center gap-1 text-[12px] text-[#F04487] mt-2 hover:text-red-600 transition"
                                        >
                                            <Trash2 size={14} />
                                            Remove
                                        </button>

                                    </div>

                                    {/* QUANTITY CONTROLS */}
                                    <div className="flex items-center gap-3 self-start sm:self-center">

                                        <button
                                            onClick={() => decreaseQuantity(item.id)}
                                            className="w-9 h-9 rounded-lg bg-[#F1F4F9] flex items-center justify-center hover:bg-[#E1E7F0] transition"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={16} />
                                        </button>

                                        <span className="text-[15px] font-bold text-[#10182D] min-w-[16px] text-center">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => increaseQuantity(item.id)}
                                            className="w-9 h-9 rounded-lg bg-[#E1E7F0] flex items-center justify-center hover:bg-[#D5DDEA] transition"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={16} />
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* ORDER SUMMARY */}
                        <div className="bg-white border border-[#E7EBF2] rounded-2xl p-6 h-fit sticky top-36">

                            <h2 className="text-[19px] font-extrabold text-[#10182D] mb-5">
                                Order Summary
                            </h2>

                            <div className="flex justify-between text-[14px] text-[#526078] mb-3">
                                <span>Items ({cartCount})</span>
                                <span>Rs. {cartTotal.toLocaleString("en-PK")}</span>
                            </div>

                            <div className="flex justify-between text-[14px] text-[#526078] mb-5">
                                <span>Delivery</span>
                                <span className="text-[#16B98A] font-bold">FREE</span>
                            </div>

                            <div className="border-t border-[#E7EBF2] pt-5 flex justify-between items-center">

                                <span className="text-[18px] font-extrabold text-[#10182D]">
                                    Total
                                </span>

                                <span className="text-[20px] font-extrabold text-[#10182D]">
                                    Rs. {cartTotal.toLocaleString("en-PK")}
                                </span>

                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#8938ED] via-[#EC3C9C] to-[#FF633D] text-white text-[14px] font-bold shadow-lg hover:opacity-90 transition"
                            >
                                Place Order Now
                            </button>

                        </div>

                    </div>

                )}

            </div>


            {/* ORDER CONFIRMATION MODAL */}
            {showConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10182D]/60 backdrop-blur-[5px] p-4">

                    <div className="w-full max-w-[450px] bg-white rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">

                        {/* GRADIENT HEADER */}
                        <div className="bg-gradient-to-r from-[#8938ED] via-[#EC3C9C] to-[#FF9D18] px-5 py-5 flex items-center justify-between">

                            <h2 className="text-white text-[17px] font-extrabold">
                                Order Confirmed!
                            </h2>

                            <button
                                onClick={handleContinueBrowsing}
                                className="text-white hover:opacity-70 transition"
                                aria-label="Close confirmation"
                            >
                                <X size={23} />
                            </button>

                        </div>

                        {/* MODAL BODY */}
                        <div className="px-5 py-8 text-center">

                            {/* SUCCESS ICON */}
                            <div className="w-14 h-14 rounded-full bg-[#D1FAE5] flex items-center justify-center mx-auto mb-4">

                                <CheckCircle2
                                    size={32}
                                    className="text-[#059669]"
                                    strokeWidth={2.2}
                                />

                            </div>

                            {/* THANK YOU MESSAGE */}
                            <h3 className="text-[19px] font-extrabold text-[#10182D] mb-2">
                                Thank you for shopping at MA♥HI!
                            </h3>

                            <p className="text-[14px] text-[#526078] leading-relaxed mb-5">
                                Your demo order for {orderedItems} item(s) has been placed.
                                Sellers have been notified for dispatch.
                            </p>

                            {/* CONTINUE BUTTON */}
                            <button
                                onClick={handleContinueBrowsing}
                                className="bg-gradient-to-r from-[#8938ED] via-[#EC3C9C] to-[#FF633D] text-white text-[14px] font-bold px-6 py-3 rounded-full shadow-lg hover:opacity-90 hover:scale-[1.02] transition"
                            >
                                Continue Browsing
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Cart;
