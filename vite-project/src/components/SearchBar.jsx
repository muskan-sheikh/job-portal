const SearchBar = () => {
    return (
        <div className="mt-10 flex justify-center">
            <div className="bg-white rounded-xl shadow-xl p-2 flex w-full max-w-3xl">
                <input
                    type="text"
                    placeholder="Search Jobs..."
                    className="flex-1 px-4 py-3 outline-none text-black"
                />

                <button className="bg-purple-600 text-white px-6 rounded-lg">
                    Search
                </button>
            </div>
        </div>
    );
};

export default SearchBar;
