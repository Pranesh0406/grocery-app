import { Link } from "react-router-dom";
import { FaTrash, FaArrowLeft, FaMinus, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
    const { cart, removeFromCart, increaseQuantity, decreaseQuantity, getCartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                    <FaShoppingCart size={40} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition shadow-lg shadow-green-200">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-50 text-gray-500 text-sm uppercase text-left">
                                <tr>
                                    <th className="py-4 px-6 font-medium">Product</th>
                                    <th className="py-4 px-6 font-medium text-center">Quantity</th>
                                    <th className="py-4 px-6 font-medium text-right">Price</th>
                                    <th className="py-4 px-6 font-medium text-right">Total</th>
                                    <th className="py-4 px-6 font-medium"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {cart.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-4">
                                                <img src={item.image} alt={item.name} className="w-16 h-16 object-contain rounded-md bg-white border border-gray-100 p-1" />
                                                <div>
                                                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                                    <p className="text-sm text-gray-500">{item.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center justify-center gap-3">
                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition"
                                                >
                                                    <FaMinus size={10} />
                                                </button>
                                                <span className="font-medium text-gray-800 w-6 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition"
                                                >
                                                    <FaPlus size={10} />
                                                </button>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-right text-gray-600">
                                            ${item.price.toFixed(2)}
                                        </td>
                                        <td className="py-4 px-6 text-right font-bold text-gray-800">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-red-400 hover:text-red-600 transition p-2 rounded-full hover:bg-red-50"
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                        <Link to="/shop" className="flex items-center gap-2 text-gray-600 hover:text-primary font-medium">
                            <FaArrowLeft /> Continue Shopping
                        </Link>
                        <button
                            onClick={clearCart}
                            className="text-red-500 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:w-96">
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 sticky top-24">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping Estimate</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax Estimate</span>
                                <span>$0.00</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between text-xl font-bold text-gray-800">
                                <span>Order Total</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                        </div>

                        <button className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-200 transition mb-3">
                            Checkout
                        </button>
                        <p className="text-xs text-center text-gray-400">
                            Taxes and shipping calculated at checkout
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
