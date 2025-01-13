/* eslint-disable @typescript-eslint/no-explicit-any */
import { ShoppingCart } from "lucide-react";
import Rating from "./Ratings";

const Modal = ({ product, onClose, handleAddToCart }: any) => {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-black/60 backdrop-blur-md">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[420px] sm:max-w-[600px] lg:max-w-[984px] p-4 max-h-[90vh] overflow-auto">
        <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white shadow-2xl rounded-2xl sm:grid sm:grid-cols-[2fr_1fr] overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-30 pointer-events-none"></div>
          <img
            className="sm:order-2 w-full object-cover h-full max-sm:max-h-[300px] drop-shadow-lg"
            src={product?.image}
            alt={product?.name}
          />
          <div className="p-5 lg:p-11 relative z-10">
            <div>
              <h2 className="text-3xl lg:text-[50px] mb-2 font-bold text-yellow-300 drop-shadow-lg">
                {product?.name}
              </h2>
              <p className="text-sm lg:text-base text-gray-100 mb-4">
                {product?.description}
              </p>
            </div>
            <div className="flex space-x-5 items-center">
              <Rating value={product?.ratings} />
            </div>
            <p className="text-sm lg:text-base mb-8 lg:mb-16 font-semibold mt-3 text-gray-200">
              {product?.seller}
            </p>

            <div className="grid lg:grid-cols-2 gap-4">
              <a
                className="bg-yellow-400 text-black rounded-lg py-3 px-6 flex items-center justify-center gap-2 text-lg font-semibold shadow-lg hover:from-orange-500 hover:to-yellow-400 hover:scale-105 transition-transform duration-300"
                href="#"
                onClick={(e) => handleAddToCart(e, product)}>
                <ShoppingCart />
                <span>{product?.price} | Add to Cart</span>
              </a>
              <a
                onClick={onClose}
                className="border border-red-600 text-red-600 rounded-lg py-3 px-6 flex items-center justify-center gap-2 text-lg font-semibold shadow-lg hover:bg-red-600 hover:text-white hover:scale-105 transition-transform duration-300"
                href="#">
                Cancel
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
