import { useRef } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useCart } from "../context/CartContext";
import useClickOutside from "../hooks/useClickOutside";
import formatPrice from "./../utils/formatPrice";

export default function CartPopup({ onClose }) {
  const { cartItems, removeFromCard, totalPrice } = useCart();

  const popupRef = useRef(null);

  useClickOutside(popupRef, onClose);

  return (
    <div className="fixed inset-0 bg-black bg-primary/40 flex justify-center items-center z-50">
      <div
        ref={popupRef}
        className="bg-white rounded-xl shadow-lg w-96 p-6 relative"
      >
        <div className="flex justify-between">
          <h4>سبد خرید</h4>
          <button
            onClick={onClose}
            className="bg-transparent border-none cursor-pointer text-2xl"
          >
            <IoMdClose />
          </button>
        </div>
        <hr />
        {cartItems.length === 0 ? (
          <p className="text-center text-[#777]">سبد شما خالی است.</p>
        ) : (
          <div>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center mb-1.5"
              >
                <div>
                  <strong>{item.name}</strong>
                  <p className="text-xs text-secondary">
                    {item.qty} × {formatPrice(item.price)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCard(item.id)}
                  className="bg-transparent border-none text-red-500 cursor-pointer"
                >
                  <FaRegTrashAlt />
                </button>
              </div>
            ))}
            <hr className="my-2" />
            <p className="text-right font-bold">
              جمع کل: {formatPrice(totalPrice)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
