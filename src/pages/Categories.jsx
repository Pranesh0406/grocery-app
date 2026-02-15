import { Link } from "react-router-dom";

const categories = [
    { name: "Vegetables", image: "https://placehold.co/300x200/22c55e/ffffff?text=Vegetables", color: "bg-green-50" },
    { name: "Fruits", image: "https://placehold.co/300x200/ef4444/ffffff?text=Fruits", color: "bg-red-50" },
    { name: "Dairy", image: "https://placehold.co/300x200/3b82f6/ffffff?text=Dairy", color: "bg-blue-50" },
    { name: "Beverages", image: "https://placehold.co/300x200/f97316/ffffff?text=Beverages", color: "bg-orange-50" },
    { name: "Snacks", image: "https://placehold.co/300x200/facc15/000000?text=Snacks", color: "bg-yellow-50" },
    { name: "Bakery", image: "https://placehold.co/300x200/d97706/ffffff?text=Bakery", color: "bg-amber-50" },
];

const Categories = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Explore Categories</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {categories.map((cat) => (
                    <Link
                        key={cat.name}
                        to={`/shop?category=${cat.name}`}
                        className={`block rounded-xl overflow-hidden shadow-sm hover:shadow-md transition transform hover:-translate-y-1 ${cat.color} group`}
                    >
                        <div className="p-6 text-center">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">{cat.name}</h3>
                            <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                                />
                            </div>
                            <p className="mt-4 text-primary font-medium group-hover:underline">Shop Now &rarr;</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Categories;
