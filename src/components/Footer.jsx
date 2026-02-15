import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-10 pb-6 mt-16">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand Info */}
                <div>
                    <h3 className="text-2xl font-bold text-primary mb-4">GroceryMart</h3>
                    <p className="text-gray-400 text-sm">
                        Fresh products delivered directly to your doorstep. Quality you can trust.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="/" className="hover:text-primary transition">Home</a></li>
                        <li><a href="/shop" className="hover:text-primary transition">Shop</a></li>
                        <li><a href="/about" className="hover:text-primary transition">About Us</a></li>
                        <li><a href="/contact" className="hover:text-primary transition">Contact</a></li>
                    </ul>
                </div>

                {/* Categories */}
                <div>
                    <h4 className="text-lg font-semibold mb-4">Categories</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="/shop?category=Vegetables" className="hover:text-primary transition">Vegetables</a></li>
                        <li><a href="/shop?category=Fruits" className="hover:text-primary transition">Fruits</a></li>
                        <li><a href="/shop?category=Dairy" className="hover:text-primary transition">Dairy</a></li>
                        <li><a href="/shop?category=Beverages" className="hover:text-primary transition">Beverages</a></li>
                    </ul>
                </div>

                {/* Contact & Socials */}
                <div>
                    <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
                    <p className="text-sm text-gray-400 mb-2">123 Grocery St, Food City</p>
                    <p className="text-sm text-gray-400 mb-4">support@grocerymart.com</p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-primary transition"><FaFacebook /></a>
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-primary transition"><FaTwitter /></a>
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-primary transition"><FaInstagram /></a>
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-primary transition"><FaLinkedin /></a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} GroceryMart. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
