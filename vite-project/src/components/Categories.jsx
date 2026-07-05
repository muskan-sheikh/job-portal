const categories = [
    {
        id: 1,
        title: "Frontend",
        jobs: 250,
        icon: "💻",
    },
    {
        id: 2,
        title: "Backend",
        jobs: 180,
        icon: "⚙️",
    },
    {
        id: 3,
        title: "Full Stack",
        jobs: 320,
        icon: "🚀",
    },
    {
        id: 4,
        title: "UI/UX",
        jobs: 95,
        icon: "🎨",
    },
    {
        id: 5,
        title: "Data Science",
        jobs: 150,
        icon: "📊",
    },
    {
        id: 6,
        title: "AI / ML",
        jobs: 120,
        icon: "🤖",
    },
];

const Categories = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center">
                    Browse Categories
                </h2>

                <p className="text-center text-gray-500 mt-3">
                    Choose your favorite category
                </p>

                <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl duration-300 cursor-pointer text-center"
                        >
                            <div className="text-5xl">{category.icon}</div>

                            <h3 className="font-bold text-xl mt-4">
                                {category.title}
                            </h3>

                            <p className="text-gray-500 mt-2">
                                {category.jobs} Jobs
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
