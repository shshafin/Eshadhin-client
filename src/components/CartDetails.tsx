/* eslint-disable @typescript-eslint/no-explicit-any */
import { Minus, Plus, Trash2 } from "lucide-react";
import { useAppDispatch } from "../redux/hooks";
import { removeFromCart, updateQuantity } from "../redux/features/cartSlice";
import { toast } from "sonner";

const CartDetails = ({ product }: any) => {
  const dispatch = useAppDispatch();

  const handleQuantity = (type: string, id: string) => {
    const payload = { type, id };
    dispatch(updateQuantity(payload));
    toast.success("Product quantity updated!");
  };

  const handleRemove = (e: any, id: string) => {
    e.stopPropagation();
    dispatch(removeFromCart(id));
    toast.success("Product removed from cart!");
  };

  return (
    <div className="flex flex-col sm:flex-row items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4 border-2 border-gray-300 rounded-xl p-4 bg-gradient-to-r from-blue-50 to-blue-100 shadow-xl transition-transform transform hover:scale-105 hover:shadow-2xl w-full max-w-lg mx-auto">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md shadow-lg transition-transform transform hover:scale-110"
      />

      <div className="flex-grow sm:mx-4 text-center sm:text-left">
        {/* Product Name */}
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-sm sm:text-lg font-bold text-blue-600">
          {product.price}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <button
          onClick={() => handleQuantity("decrement", product.id)}
          className="bg-gradient-to-r from-red-500 to-pink-600 text-white p-2 sm:p-3 rounded-full hover:scale-110 transform transition duration-300 shadow-lg">
          <Minus size={20} />
        </button>
        <span className="text-base sm:text-lg font-semibold text-gray-800">
          {product.quantity}
        </span>
        <button
          onClick={() => handleQuantity("increment", product.id)}
          className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2 sm:p-3 rounded-full hover:scale-110 transform transition duration-300 shadow-lg">
          <Plus size={20} />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={(e) => handleRemove(e, product.id)}
        className="bg-gradient-to-r from-red-600 to-red-700 text-white p-2 sm:p-3 rounded-full hover:scale-110 transform transition duration-300 shadow-lg">
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartDetails;
