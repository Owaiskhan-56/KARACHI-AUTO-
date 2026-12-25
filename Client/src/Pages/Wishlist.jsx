import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import Loader from "../components/common/Loader";
import ProductCard from "../components/product/ProductCard";

const Wishlist = () => {
  const { products, loading } = useWishlist();

  if (loading) return <Loader />;

  if (products.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">Your wishlist is empty</h1>
        <p className="mt-2 text-gray-500">Tap the heart on any dress to save it here.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-primary">
        My Wishlist ({products.length})
      </h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div key={product._id}>
            <ProductCard product={product} />
            <Link
              to={`/products/${product._id}`}
              className="mt-2 block rounded bg-primary py-2 text-center text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Choose options
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;