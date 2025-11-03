import { useState } from "react";
import { FaCartPlus } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { Link } from "react-router-dom";
import { useCart } from "./../context/CartContext";
import AuthPopup from "./AuthPopup";
import CartPopup from "./CartPopup";

export default function Navbar() {
  const { cartItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const toggleCart = () => setIsOpen(!isOpen);
  const toggleAuth = () => setIsAuthOpen(!isAuthOpen);

  return (
    <nav className="flex justify-between items-center px-4 py-8 bg-nav border-b-navBorder relative">
      <div className="flex gap-5">
        <Link to="/">خانه</Link>
        <Link to="/Shop">دوره ها</Link>
      </div>

      <div className="flex gap-4">
        <button onClick={toggleAuth} className="cursor-pointer">
          <MdAccountCircle className="size-6" />
        </button>

        <div className="relative cursor-pointer" onClick={toggleCart}>
          <FaCartPlus className="size-6" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2.5 bg-red-500 text-white rounded-[50%] w-4.5 h-4.5 text-xs flex justify-center items-center">
              {cartItems.length}
            </span>
          )}
        </div>
      </div>

      {isOpen && <CartPopup onClose={toggleCart} />}
      {isAuthOpen && <AuthPopup onClose={toggleAuth} />}
    </nav>
  );
}
