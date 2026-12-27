import { useContext, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CartContext } from "../../../Context/CartContext";

export default function ProductSlider({ title, products, withDeals = false }) {
  const { addToCart } = useContext(CartContext);
  const rowRef = useRef(null);

  const scrollRow = (offset) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section
      id={withDeals ? "deals" : undefined}
      className="bg-white mx-4 md:mx-[30px] mt-5 p-5 relative"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold text-black">{title}</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollRow(-300)}
            aria-label="Scroll left"
            className="p-1.5 rounded border border-gray-300 hover:bg-gray-100 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRow(300)}
            aria-label="Scroll right"
            className="p-1.5 rounded border border-gray-300 hover:bg-gray-100 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex overflow-x-auto gap-4 mt-2 pb-2 scroll-smooth"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className={`shrink-0 flex flex-col justify-between ${
              withDeals ? "w-[210px]" : "w-[180px]"
            }`}
          >
            <img
              src={product.img}
              alt=""
              className="w-full h-[180px] object-cover rounded cursor-pointer hover:scale-[1.02] transition-transform"
              onClick={() => addToCart(product)}
            />

            {withDeals && (
              <div className="mt-2.5 flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="bg-[#be0b3b] text-white px-1.5 py-0.5 rounded-xs font-medium">
                    27% off
                  </span>
                  <span className="text-[#be0b3b] font-semibold">Deal</span>
                </div>
                <p className="text-gray-700 text-xs">
                  <span className="text-base font-bold text-black mr-1">
                    ${product.price.toFixed(2)}
                  </span>
                  List Price: ${product.listPrice.toFixed(2)}
                </p>
                <h4 className="text-sm font-medium text-gray-800 truncate">
                  {product.title}
                </h4>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="mt-1 py-1.5 px-3 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] text-black text-xs font-semibold cursor-pointer transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
