import ProductCard from "./ProductCard";

const FeaturedSection = ({ title, products }) => {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-primary after:rounded-full">
                        {title}
                    </h2>
                    <a href="/shop" className="text-primary font-medium hover:underline">View All</a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedSection;
