import { Link } from "react-router-dom";
import formatPrice from "./../utils/formatPrice";

export default function ProductCard({ product }) {
  return (
    <div className="border-cartProduct rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full rounded-xl mb-3"
      />
      <h3 className="text-base mb-2">{product.name}</h3>
      <p className="text-secondary text-base text-lg">
        {product.description.slice(0, 80)}...
      </p>
      <div className="flex justify-between items-center mt-3">
        <Link
          to={`/product/${product.id}`}
          className="bg-cardSpan text-white px-2 py-3 rounded-lg no-underline"
        >
          مشاهده
        </Link>
        <span className="text-cardSpan font-bold">
          {formatPrice(product.price)}
        </span>
      </div>
    </div>
  );
}
