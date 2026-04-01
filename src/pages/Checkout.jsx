import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";

const Checkout = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold">🛒 Your cart is empty </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 border p-4 rounded-lg"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="flex-grow">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-gray-600">
                ₹ {item.price} × {item.quantity}
              </p>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-gray-400 hover:cursor-pointer hover:text-gray-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6 flex justify-between items-center">
        <h3 className="text-xl font-bold">Total: ₹ {totalPrice}</h3>

        <button
          onClick={() => dispatch(clearCart())}
          // onClick={() => alert("order created successfully  ")}
          className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 hover:cursor-pointer"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
