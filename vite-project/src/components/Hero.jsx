import SearchBar from "./SearchBar";

const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-purple-600 to-indigo-600 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-6 text-center text-white">
                <h1 className="text-6xl font-bold">Find Your Dream Job</h1>

                <p className="mt-5 text-xl">
                    Search thousands of jobs from top companies.
                </p>

                <SearchBar />
            </div>
        </section>
    );
};

export default Hero;
