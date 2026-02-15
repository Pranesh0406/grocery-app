import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <div className="relative bg-green-50 overflow-hidden rounded-2xl mx-4 mt-6">
            <div className="container mx-auto px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-10">

                {/* Content */}
                <div className="flex-1 text-center md:text-left z-10">
                    <div className="inline-block bg-green-100 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                        Free Delivery on orders over $50
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Fresh Organic <br /><span className="text-primary">Groceries</span> Delivered
                    </h1>
                    <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto md:mx-0">
                        Shop the freshest vegetables, fruits, and daily essentials.
                        Locally sourced and delivered with care.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <Link to="/shop" className="bg-primary hover:bg-green-600 text-white px-8 py-3.5 rounded-full font-bold transition shadow-lg shadow-green-200">
                            Shop Now
                        </Link>
                        <Link to="/categories" className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-3.5 rounded-full font-bold transition">
                            View Categories
                        </Link>
                    </div>
                </div>

                {/* Image Placeholder */}
                <div className="flex-1 relative">
                    <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary rounded-full filter blur-3xl opacity-20"></div>
                    <img
                        src="https://placehold.co/600x400/10b981/ffffff?text=Fresh+Vegetables+Banner"
                        alt="Grocery Banner"
                        className="w-full h-auto rounded-3xl shadow-xl transform rotate-2 hover:rotate-0 transition duration-500"
                    />
                </div>
            </div>
        </div>
    );
};

export default Hero;
