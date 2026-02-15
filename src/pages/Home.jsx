import Hero from "../components/Hero";
import FeaturedSection from "../components/FeaturedSection";
import products from "../data/products.json";

const Home = () => {
    // Get top rated products
    const topRated = products.filter(p => p.rating >= 4.5).slice(0, 4);

    return (
        <div>
            <Hero />

            <div className="container mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Promotional Banners */}
                <div className="md:col-span-2 bg-yellow-100 rounded-xl p-8 flex items-center justify-between relative overflow-hidden">
                    <div className="z-10">
                        <span className="text-yellow-600 font-bold text-sm tracking-wider uppercase mb-2 block">Summer Sale</span>
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">Fresh Fruits <br /> & Vegetables</h3>
                        <p className="text-gray-600 mb-6">Up to 30% off</p>
                        <a href="/shop" className="bg-yellow-500 text-white px-6 py-2 rounded-full font-bold hover:bg-yellow-600 transition">Shop Now</a>
                    </div>
                    <img src="https://placehold.co/200x200/fde047/ffffff?text=Fruits" className="absolute right-0 bottom-0 opacity-50 w-48" alt="Fruits" />
                </div>

                <div className="bg-blue-100 rounded-xl p-8 relative overflow-hidden">
                    <div className="z-10 relative">
                        <span className="text-blue-600 font-bold text-sm tracking-wider uppercase mb-2 block">New Arrivals</span>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Daily Essentials</h3>
                        <a href="/shop" className="text-blue-600 font-bold hover:underline">Explore &rarr;</a>
                    </div>
                    <img src="https://placehold.co/150x150/93c5fd/ffffff?text=Milk" className="absolute right-[-20px] bottom-[-20px] opacity-50 w-32" alt="Milk" />
                </div>
            </div>

            <FeaturedSection title="Best Selling Products" products={topRated} />

            <section className="bg-primary text-white py-16 mt-12">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Join our Newsletter</h2>
                    <p className="mb-8 max-w-lg mx-auto opacity-90">Subscribe to get updates on new products and special offers.</p>
                    <div className="flex max-w-md mx-auto bg-white rounded-full p-1 pl-4">
                        <input type="email" placeholder="Your email address" className="flex-1 text-gray-800 outline-none" />
                        <button className="bg-dark text-white px-6 py-2 rounded-full font-bold hover:bg-gray-800 transition">Subscribe</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
