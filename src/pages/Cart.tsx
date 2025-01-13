/* eslint-disable @typescript-eslint/no-explicit-any */

import CartDetails from "../components/CartDetails";
import OrderSummary from "../components/OrderSummary";
import { useAppSelector } from "../redux/hooks";

const Cart = () => {
  const products = useAppSelector((store) => store.cart.products);

  return (
    <div className="container mt-10 mx-auto">
      {/* Background Gradient */}
      <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 py-10 rounded-lg shadow-lg">
        {/* Flex Layout for Cart Details and Order Summary */}
        <div className="flex lg:flex-row flex-col-reverse justify-center lg:space-x-40 px-6 lg:px-16">
          {/* Cart Details Section */}
          <div className="space-y-5 lg:mt-0 mt-5">
            {products.length ? (
              products.map((product: any) => (
                <CartDetails
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <p className="text-2xl text-white text-center">
                No products found in your cart.
              </p>
            )}
          </div>

          {/* Order Summary Section */}
          <div className="w-full lg:w-1/3 bg-gray-50 rounded-lg p-6 shadow-xl">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
