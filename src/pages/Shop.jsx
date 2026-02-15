import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products.json";

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryFilter = searchParams.get("category");
    const searchFilter = searchParams.get("search") || "";

    const [sortOption, setSortOption] = useState("default");

    const categories = ["All", "Vegetables", "Fruits", "Dairy", "Beverages", "Snacks", "Bakery"];

    const filteredProducts = useMemo(() => {
        let result = products;

        if (categoryFilter && categoryFilter !== "All") {
            result = result.filter(p => p.category === categoryFilter);
        }

        if (searchFilter) {
            result = result.filter(p => p.name.toLowerCase().includes(searchFilter.toLowerCase()));
        }

        if (sortOption === "price-low") {
            result = [...result].sort((a, b) => a.price - b.price);
        } else if (sortOption === "price-high") {
            result = [...result].sort((a, b) => b.price - a.price);
        }

        return result;
    }, [categoryFilter, searchFilter, sortOption]);

    const handleCategoryChange = (cat) => {
        if (cat === "All") {
            searchParams.delete("category");
        } else {
            searchParams.set("category", cat);
        }
        setSearchParams(searchParams);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center bg-green-50 py-8 rounded-xl">Shop Our Products</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                        <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Categories</h3>
                        <ul className="space-y-2">
                            {categories.map(cat => (
                                <li key={cat}>
                                    <button
                                        onClick={() => handleCategoryChange(cat)}
                                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${(cat === "All" && !categoryFilter) || cat === categoryFilter
                                                ? "bg-primary text-white font-medium"
                                                : "text-gray-600 hover:bg-gray-50"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <p className="text-gray-500">Showing <span className="font-bold text-gray-800">{filteredProducts.length}</span> results</p>

                        <div className="flex items-center gap-2">
                            <label className="text-sm text-gray-500 hidden sm:block">Sort by:</label>
                            <select
                                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-primary"
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                            >
                                <option value="default">Relevance</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                            <h3 className="text-xl font-bold text-gray-400">No products found</h3>
                            <p className="text-gray-500 mt-2">Try adjusting your filters or search.</p>
                            <button
                                onClick={() => {
                                    setSortOption('default');
                                    setSearchParams({});
                                }}
                                className="mt-4 text-primary font-medium hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
