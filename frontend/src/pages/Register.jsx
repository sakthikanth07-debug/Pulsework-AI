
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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 sm:p-10 border border-white/15"
            >

                <h2 className="text-3xl font-bold tracking-tight text-center text-slate-900 mb-2">
                    Student Registration
                </h2>

                <p className="text-sm text-center text-slate-500 mb-8">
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
                        className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />

                    <input
                        name="department"
                        type="text"
                        placeholder="Department"
                        value={form.department}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />

                    <input
                        name="age"
                        type="number"
                        placeholder="Age"
                        value={form.age}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-12 mt-1 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 cursor-pointer"
                    >
                        {loading ? "Registering..." : "Register"}
                    </Button>

                </div>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?
                </p>

                <Link
                    to="/login"
                    className="block w-full py-2.5 mt-2 text-center rounded-xl border border-indigo-200 bg-indigo-50/50 text-indigo-700 text-sm font-semibold hover:bg-indigo-50 hover:border-indigo-300 transition"
                >
                    Login Now
                </Link>

            </form>

        </div>
    );
}

export default Register;
