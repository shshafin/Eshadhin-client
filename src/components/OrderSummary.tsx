import { CreditCard, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { clearCart } from "../redux/features/cartSlice";
import { toast } from "sonner";

const OrderSummary = () => {
  const dispatch = useAppDispatch();
  const { selectedItems, totalPrice, tax, taxRate, grandTotal } =
    useAppSelector((store) => store.cart);

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart has been cleared!");
  };

  return (
    <div className="w-full lg:w-96 bg-white rounded-xl shadow-xl p-6 space-y-6 border-t-4 border-indigo-600">
      {/* Order Summary Table */}
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-gray-900">Order Summary</h1>

        {/* Table of Order Details */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 px-4 text-sm text-gray-600 font-semibold">
                  Details
                </th>
                <th className="py-2 px-4 text-sm text-gray-600 font-semibold">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 hover:bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200 transition-colors">
                <td className="py-2 px-4 text-sm font-medium text-gray-700">
                  Selected Items
                </td>
                <td className="py-2 px-4 text-sm font-semibold text-gray-900">
                  {selectedItems}
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200 transition-colors">
                <td className="py-2 px-4 text-sm font-medium text-gray-700">
                  Total Price
                </td>
                <td className="py-2 px-4 text-sm font-semibold text-gray-900">
                  ${totalPrice.toFixed(2)}
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200 transition-colors">
                <td className="py-2 px-4 text-sm font-medium text-gray-700">
                  Tax ({taxRate * 100}%)
                </td>
                <td className="py-2 px-4 text-sm font-semibold text-gray-900">
                  ${tax.toFixed(2)}
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200 transition-colors">
                <td className="py-2 px-4 text-sm font-medium text-gray-700">
                  Grand Total
                </td>
                <td className="py-2 px-4 text-sm font-semibold text-gray-900">
                  ${grandTotal.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4">
        {/* Clear Cart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleClearCart();
          }}
          className="w-full flex justify-between items-center px-5 py-3 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 text-white rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 transform shadow-lg">
          <span>Clear Cart</span>
          <Trash2
            className="text-white"
            width={18}
            height={18}
          />
        </button>

        {/* Proceed Checkout Button */}

        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="w-full flex justify-between items-center px-5 py-3 bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 text-white rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 transform shadow-lg">
          <span>Proceed to Checkout</span>

          <CreditCard
            className="text-white"
            width={18}
            height={18}
          />
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
