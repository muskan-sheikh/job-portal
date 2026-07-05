import { useState } from "react";
import InputField from "../components/InputField";
import { Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({
            email,
            password,
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-purple-600 to-indigo-600 flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white w-[420px] rounded-2xl shadow-2xl p-8"
            >
                <h1 className="text-3xl font-bold text-center mb-8">Login</h1>

                <InputField
                    label="Email"
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <InputField
                    label="Password"
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:scale-105 duration-300">
                    Login
                </button>

                <p className="mt-5 text-center">
                    Don't have an account?
                    <Link to="/register" className="text-purple-600 ml-2">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
