import { useContext, useState } from "react";
import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { CartContext } from "../../Context/CartContext";

const categories = ["All", "Electronics", "Home", "Fashion", "Books"];
const subNavLinks = [
  "Today's Deals",
  "Customer Service",
  "Registry",
  "Gift Cards",
  "Sell",
];

export default function Header() {
  const { cartItems, cartOpen, setCartOpen, removeFromCart, totalCount, totalPrice } =
    useContext(CartContext);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <header className="w-full sticky top-0 z-30">
        <div className="bg-[#131921] text-white flex items-center justify-between px-4 md:px-5 py-2.5 gap-3">
          <a href="#hero" className="shrink-0 flex items-center">
            <img
              src={`${import.meta.env.BASE_URL}assets/amazon_logo.png`}
              alt=""
              className="w-[95px] md:w-[105px]"
            />
          </a>

          <div className="hidden md:flex items-end gap-1.5 text-[13px] text-[#c4c4c4] shrink-0 cursor-pointer hover:outline hover:outline-1 hover:outline-white p-1.5 rounded-xs">
            <MapPin className="w-4 h-4 text-white mb-0.5" />
            <div>
              <p className="text-[11px] leading-none">Deliver to</p>
              <h1 className="text-sm font-semibold text-white leading-tight">
                United Kingdom
              </h1>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex-1 flex items-center bg-white text-gray-500 max-w-[1000px] rounded overflow-hidden h-10"
          >
            <div className="hidden sm:flex items-center px-3 gap-1.5 bg-[#e5e5e5] h-full text-gray-700 text-xs border-r border-gray-300">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Category"
                className="bg-transparent outline-none cursor-pointer font-medium"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Amazon"
              className="border-none outline-none pl-4 pr-2 w-full text-sm text-black"
            />

            <button
              type="submit"
              aria-label="Search"
              className="h-full px-3.5 bg-[#ffd64f] hover:bg-[#f3c637] text-black flex items-center justify-center cursor-pointer transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          <div className="hidden lg:flex items-center gap-1 font-semibold text-sm shrink-0 cursor-pointer p-1.5">
            <img src={`${import.meta.env.BASE_URL}assets/us_flag.png`} alt="" className="w-6" />
            <span>EN</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
          </div>

          <div className="hidden md:block shrink-0 cursor-pointer p-1.5">
            <p className="text-[11px] text-[#c4c4c4] leading-none">
              Hello, Sign in
            </p>
            <h1 className="text-sm font-semibold flex items-center gap-1 leading-tight">
              Account &amp; Lists
              <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
            </h1>
          </div>

          <div className="hidden lg:block shrink-0 cursor-pointer p-1.5">
            <p className="text-[11px] text-[#c4c4c4] leading-none">Return</p>
            <h1 className="text-sm font-semibold leading-tight">&amp; Orders</h1>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-end gap-1.5 text-white bg-transparent border-0 cursor-pointer shrink-0 p-1.5 relative"
          >
            <div className="relative">
              <ShoppingCart className="w-7 h-7" />
              <span className="absolute -top-2 left-2.5 bg-[#f08804] text-black font-bold text-xs px-1.5 rounded-full leading-tight">
                {totalCount}
              </span>
            </div>
            <h4 className="hidden sm:block text-sm font-semibold">Cart</h4>
          </button>
        </div>

        <div className="bg-[#232f3e] text-white flex items-center gap-5 px-5 py-2 text-sm overflow-x-auto">
          <div className="flex items-center gap-1.5 font-medium shrink-0 cursor-pointer">
            <Menu className="w-5 h-5" />
            <p>All</p>
          </div>
          {subNavLinks.map((link) => (
            <p
              key={link}
              className="shrink-0 cursor-pointer hover:underline underline-offset-4"
            >
              {link}
            </p>
          ))}
        </div>
      </header>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="w-full max-w-md bg-white text-black h-full p-6 flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-bold">
                Shopping Cart ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-gray-500 text-center mt-10">
                  Your Amazon Cart is empty.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b pb-3"
                  >
                    <img
                      src={item.img}
                      alt=""
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.title}</p>
                      <p className="text-xs text-gray-600">
                        ${item.price.toFixed(2)} x {item.quantity}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="text-red-600 hover:text-red-800 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between font-bold text-lg">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full py-2.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] text-black font-semibold cursor-pointer transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
