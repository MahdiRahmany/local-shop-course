import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import formatPrice from "../utils/formatPrice";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCard } = useCart();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.products.find((p) => p.id === Number(id));
        setProduct(found || null);
      })
      .catch(() => setProduct(null));
  }, [id]);

  if (product === null) {
    return <p className="text-center p-8">محصولی یافت نشد.</p>;
  }

  return (
    <section className="p-8 max-w-full my-auto">
      <Link to={"/shop"} className="no-underline">
        → بازگشت به دوره‌ها
      </Link>
      <div className="grid grid-cols-[1fr_1.2fr] gap-8 mt-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-xl"
        />
        <div>
          <h2 className="mb-2">{product.name}</h2>
          <p className="text-primary mb-4 leading">{product.description}</p>
          <h3 className="text-cardSpan mb-5">{formatPrice(product.price)}</h3>
          <button
            onClick={() => addToCard(product)}
            className="bg-detail text-white px-3 py-4 rounded-xl border-none cursor-pointer
          "
          >
            افزودن به سبد خرید
          </button>
        </div>
      </div>
    </section>
  );
}
