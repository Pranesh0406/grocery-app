import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaSearch, FaBars, FaTimes, FaUser } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getCartCount } = useCart();
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/shop?search=${searchTerm}`);
            setIsOpen(false);
        }
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    GroceryMart
                </Link>

                {/* Desktop Search */}
                <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-10 max-w-lg relative">
                    <input
                        type="text"
                        placeholder="Search for vegetables, fruits..."
                        className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="absolute right-3 top-2.5 text-gray-500 hover:text-primary">
                        <FaSearch />
                    </button>
                </form>

                {/* Desktop Links & Icons */}
                <div className="hidden md:flex items-center gap-6">
                    <Link to="/" className="text-gray-700 hover:text-primary font-medium">Home</Link>
                    <Link to="/shop" className="text-gray-700 hover:text-primary font-medium">Shop</Link>
                    <Link to="/categories" className="text-gray-700 hover:text-primary font-medium">Categories</Link>

                    <button className="flex items-center gap-1 text-gray-700 hover:text-primary font-medium">
                        <FaUser /> Login
                    </button>

                    <Link to="/cart" className="relative text-gray-700 hover:text-primary">
                        <FaShoppingCart size={24} />
                        {getCartCount() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                                {getCartCount()}
                            </span>
                        )}
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-700 text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-lg absolute w-full left-0">
                    <form onSubmit={handleSearch} className="mb-4 relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="absolute right-3 top-2.5 text-gray-500">
                            <FaSearch />
                        </button>
                    </form>

                    <div className="flex flex-col gap-4">
                        <Link to="/" className="text-gray-700 hover:text-primary font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/shop" className="text-gray-700 hover:text-primary font-medium" onClick={() => setIsOpen(false)}>Shop</Link>
                        <Link to="/categories" className="text-gray-700 hover:text-primary font-medium" onClick={() => setIsOpen(false)}>Categories</Link>
                        <Link to="/cart" className="flex justify-between text-gray-700 hover:text-primary font-medium" onClick={() => setIsOpen(false)}>
                            Cart
                            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">{getCartCount()}</span>
                        </Link>
                        <button className="text-left text-gray-700 hover:text-primary font-medium">Login</button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
