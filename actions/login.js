//actions\login.js
"use server";

import * as z from "zod";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import { login } from "../actions/login.js"; // Adjust the import path as needed

import { LoginSchema } from "../schemas";

export const login = async (values) => {
    const validatedFields = LoginSchema.safeParse(values);
    console.log("🚀🚀🚀 ~ login ~ validatedFields:", validatedFields)


    if (!validatedFields.success) {
        return {
            error: "Invalid fields!"
        }
    }
    const response = await fetch("https://backend-09d7.onrender.com/api/v1/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedFields.data),
    });
    console.log("🚀🚀🚀 ~ login ~ response:", response)


    const data = await response.json();
    console.log("🚀🚀🚀 ~ login ~ data:", data)


    if (!response.ok) {
        return {
            error: data.error || "Failed to register.",
        };
    }




    return {success: "Login successful!", data : data};
};
