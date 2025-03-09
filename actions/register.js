"use server";

import * as z from "zod";

import { RegisterSchema } from "../schemas";

export const register = async (values) => {
    const validatedFields = RegisterSchema.safeParse(values);

    if (!validatedFields.success) {
        return {
            error: "Invalid fields!"
        }
    }
    const response = await fetch("https://backend-09d7.onrender.com/api/v1/auth/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedFields.data),
    });

    const data = await response.json();

    if (!response.ok) {
        return {
            error: data.error || "Failed to register.",
        };
    }

    // Save token to localStorage
    if (data.token) {
        localStorage.setItem("authToken", data.token);
    }

    return {
        success: data.message || "Registration successful!",
    };
    return { success: "Email sent!" }
};
