
import { registerStudent } from "../services/StudentApi";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await registerStudent(form);

            alert(response.message || "Registration successful!");

            navigate("/login", { replace: true });

        } catch (error) {
            console.error("Registration error:", error);

            alert(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-800 p-6">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            >

                <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-2">
                    Student Registration
                </h2>

                <p className="text-center text-gray-500 mb-8">
                    Create your account to continue.
                </p>

                <div className="flex flex-col gap-4">

                    <input
                        name="name"
                        type="text"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-xl"
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-xl"
                    />

                    <input
                        name="department"
                        type="text"
                        placeholder="Department"
                        value={form.department}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-xl"
                    />

                    <input
                        name="age"
                        type="number"
                        placeholder="Age"
                        value={form.age}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-xl"
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-xl"
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full py-6 rounded-xl bg-blue-600 hover:bg-blue-700"
                    >
                        {loading ? "Registering..." : "Register"}
                    </Button>

                </div>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?
                </p>

                <Link
                    to="/login"
                    className="block text-center text-blue-600 font-bold mt-2"
                >
                    Login Now
                </Link>

            </form>

        </div>
    );
}

export default Register;
