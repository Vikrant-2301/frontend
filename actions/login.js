"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/actions/login"; // Adjust the import path as needed

export default function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const values = Object.fromEntries(formData.entries());

        const result = await login(values);

        if (result.error) {
            setError(result.error);
            setSuccess("");
        } else if (result.success) {
            setSuccess(result.success);
            setError("");

            // Store user data in localStorage (if needed)
            localStorage.setItem("token", result.data.token); // Example: Store token
            localStorage.setItem("role", result.data.role); // Example: Store role
            localStorage.setItem("name", result.data.name); // Example: Store name
            localStorage.setItem("email", result.data.email); // Example: Store email

            // Redirect to /dashboard
            router.push("/dashboard");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required />
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <button type="submit">Login</button>
        </form>
    );
}