import getAllProducts from "../data/products";
import ProductCartPage from "./ProductCardPage";

const ProductPage = () => {
  const products = getAllProducts();

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Section Header */}
      <h1 className="text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-transparent bg-clip-text">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
        {products.map((product) => (
          <ProductCartPage
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
