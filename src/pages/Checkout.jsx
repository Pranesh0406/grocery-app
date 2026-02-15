import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        zip: "",
        card: "",
        expiry: "",
        cvv: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate payment processing
        setTimeout(() => {
            clearCart();
            toast.success("Order placed successfully! Thank you for shopping.");
            navigate("/");
        }, 1500);
    };

    if (cart.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
                <button onClick={() => navigate("/shop")} className="mt-4 text-primary hover:underline">Go Shopping</button>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
                {/* Form */}
                <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-6 text-gray-800">Shipping Information</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input required type="text" name="name" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input required type="email" name="email" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <input required type="text" name="address" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                <input required type="text" name="city" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                <input required type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                                <input required type="text" name="zip" onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                        </div>

                        <h2 className="text-xl font-bold mt-8 mb-4 text-gray-800">Payment Details</h2>
                        <div className="bg-gray-50 p-4 rounded-lg mb-4 text-sm text-gray-500">
                            This is a demo. No real payment will be simulated.
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                            <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                                <input required type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                                <input required type="text" placeholder="123" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-1 focus:ring-primary focus:outline-none" />
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-primary hover:bg-green-600 text-white font-bold py-3 rounded-lg mt-6 shadow-lg transition">
                            Place Order (${getCartTotal().toFixed(2)})
                        </button>
                    </form>
                </div>

                {/* Mini Cart Summary */}
                <div className="lg:w-80">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                        <h3 className="font-bold text-gray-800 mb-4">Your Order</h3>
                        <ul className="space-y-4 mb-4 max-h-80 overflow-y-auto">
                            {cart.map(item => (
                                <li key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                                    <span className="font-medium text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="border-t border-gray-300 pt-4 flex justify-between font-bold text-lg text-gray-800">
                            <span>Total</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
