import { useState } from "react";
import InputField from "../components/InputField";
import { Link } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,

            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(formData);
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-purple-600 to-indigo-600 flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white w-[450px] rounded-2xl shadow-2xl p-8"
            >
                <h1 className="text-3xl font-bold text-center mb-8">
                    Register
                </h1>

                <InputField
                    label="Name"
                    type="text"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    name="name"
                />

                <InputField
                    label="Email"
                    type="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    name="email"
                />

                <InputField
                    label="Password"
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    name="password"
                />

                <InputField
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    name="confirmPassword"
                />

                <button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg">
                    Register
                </button>

                <p className="text-center mt-5">
                    Already have an account?
                    <Link className="text-purple-600 ml-2" to="/login">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
