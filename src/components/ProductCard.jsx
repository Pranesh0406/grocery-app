import { FaStar, FaShoppingCart, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 overflow-hidden flex flex-col transition-all duration-300 group"
        >
            <div className="relative h-48 overflow-hidden bg-gray-50 flex items-center justify-center">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-white bg-opacity-90 px-2 py-1 rounded-md text-xs font-bold text-gray-600 shadow-sm border border-gray-100">
                    {product.category}
                </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800 text-lg line-clamp-2 leading-tight min-h-[44px]">
                        {product.name}
                    </h3>
                </div>

                <div className="flex items-center gap-1 text-yellow-400 text-sm mb-4">
                    <FaStar />
                    <span className="text-gray-500 font-medium">({product.rating})</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="flex items-center gap-2 bg-green-50 text-green-600 hover:bg-primary hover:text-white px-4 py-2 rounded-full font-medium transition-colors duration-200 text-sm"
                    >
                        <FaPlus size={12} /> Add
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
