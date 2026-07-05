import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-purple-600">
                    JobPortal
                </h1>

                <ul className="flex gap-8">
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/jobs">Jobs</Link>
                    </li>

                    <li>
                        <Link to="/login">Login</Link>
                    </li>

                    <li>
                        <Link
                            to="/register"
                            className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                        >
                            Register
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
