import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const location = useLocation();

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isLoginPage = location.pathname === "/login";

  return (
    <nav className="flex justify-between items-center p-6 bg-gray-800 text-white">
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="w-20" />
      </Link>

      {!isLoginPage && (
        <Link to="/checkout" className="relative">
          🛒
          {totalQuantity > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-500 text-[10px] px-2 py-1 rounded-full">
              {totalQuantity}
            </span>
          )}
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
