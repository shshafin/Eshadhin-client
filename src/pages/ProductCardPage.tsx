import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addToCart, updateQuantity } from "../redux/features/cartSlice";
import { TProduct } from "../types/product.type";
import { RootState } from "../redux/store";
import Modal from "../components/Modal";
import { toast } from "sonner";

const ProductCartPage = ({ product }: { product: TProduct }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<TProduct | null>(null);
  const dispatch = useAppDispatch();

  const cart = useAppSelector((state: RootState) => state.cart.products);

  const handleShowModal = (product: TProduct) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    setShowModal(false);
  };
  const handleAddToCart = (product: TProduct, type: string) => {
    const toastId = toast.loading("Logging in...");
    const existingProduct = cart.find(
      (item: TProduct) => item.id === product.id
    );

    if (existingProduct) {
      const userConfirmed = window.confirm(
        "This product is already in the cart. Do you want to update the quantity?"
      );

      if (userConfirmed) {
        dispatch(updateQuantity({ type, id: product.id }));
        toast.success("Product quantity updated!", { id: toastId });
      } else {
        toast.dismiss(toastId);
      }
    } else {
      dispatch(addToCart(product));
      toast.success("Product added to the cart!", { id: toastId });
    }
  };

  return (
    <div className="relative">
      {/* Modal */}
      {showModal && (
        <Modal
          product={selectedProduct}
          onClose={handleCloseModal}
          handleAddToCart={() => handleAddToCart(selectedProduct!, "increment")}
        />
      )}

      {/* Product Card */}
      <div
        onClick={() => handleShowModal(product)}
        className="group relative bg-gradient-to-b from-indigo-100 to-white border border-gray-200 rounded-xl shadow-xl hover:shadow-2xl overflow-hidden transition-transform transform hover:scale-105 flex flex-col h-[25rem]">
        {/* Product Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <span className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
            New
          </span>
        </div>

        {/* Product Info */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-indigo-600">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm my-3 line-clamp-3">
            {product.description}
          </p>
          <div className="mt-auto">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-red-500">
                {product.price}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(product, "increment");
                }}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-500 transition-all duration-300">
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-800 opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col items-center justify-center text-white text-center pointer-events-none">
          <p className="text-xl font-semibold mb-3">{product.description}</p>
          <button
            className="px-4 py-2 bg-white text-indigo-700 font-semibold rounded-full shadow-md hover:bg-gray-200 transition-all duration-300 pointer-events-auto"
            onClick={(e) => {
              e.stopPropagation();
              handleShowModal(product);
            }}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCartPage;
