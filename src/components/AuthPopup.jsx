import { useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import useClickOutside from "./../hooks/useClickOutside";

export default function AuthPopup({ onClose }) {
  const [isLogin, setIsLogin] = useState(false);

  const toggleForm = () => setIsLogin(!isLogin);
  const popupRef = useRef(null);

  useClickOutside(popupRef, onClose);

  return (
    <div className="fixed inset-0 bg-black bg-primary/40 flex justify-center items-center z-50">
      <div
        ref={popupRef}
        className="bg-white rounded-xl shadow-lg w-96 p-6 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 text-xl cursor-pointer"
        >
          <IoMdClose />
        </button>

        <h2 className="text-center text-lg font-bold mb-4">
          {isLogin ? "ثبت نام کاربر" : "ورود کاربر"}
        </h2>

        {!isLogin ? (
          <form className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="نام کامل"
              className="border border-gray-300 rounded-lg p-2 focus:outline-blue-500"
            />
            <input
              type="email"
              placeholder="ایمیل"
              className="border border-gray-300 rounded-lg p-2 focus:outline-blue-500"
            />
            <input
              type="password"
              placeholder="رمز عبور"
              className="border border-gray-300 rounded-lg p-2 focus:outline-blue-500"
            />
            <button
              typeof="submit"
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
            >
              ثبت نام
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="ایمیل"
              className="border border-gray-300 rounded-lg p-2 focus:outline-blue-500"
            />
            <input
              type="password"
              placeholder="رمز عبور"
              className="border border-gray-300 rounded-lg p-2 focus:outline-blue-500"
            />
            <button
              type="submit"
              className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition cursor-pointer"
            >
              ورود
            </button>
          </form>
        )}

        <p className="text-center mt-4 text-sm text-gray-600">
          {isLogin ? (
            <>
              حساب ندارید؟{" "}
              <button
                onClick={toggleForm}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                ثبت نام
              </button>
            </>
          ) : (
            <>
              حساب دارید؟{" "}
              <button
                onClick={toggleForm}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                وارد شوید
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
