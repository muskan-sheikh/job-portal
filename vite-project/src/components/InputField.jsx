const InputField = ({ type, placeholder, value, onChange, label }) => {
    return (
        <div className="mb-5">
            <label className="block mb-2 font-semibold">{label}</label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-600"
            />
        </div>
    );
};

export default InputField;
