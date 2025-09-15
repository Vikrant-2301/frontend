//actions\register.js
"use server";

import * as z from "zod";
import { RegisterSchema } from "../schemas";

export const register = async (values) => {
  const validatedFields = RegisterSchema.safeParse(values);

  if (!validatedFields.success) {
    console.error("Validation failed:", validatedFields.error);
    return { error: "Invalid fields!" };
  }

  const { name, email, password } = validatedFields.data;

  // ✅ Split name into firstName and lastName
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ") || " ";

  const payload = {
    firstName,
    lastName,
    email,
    password,
  };

  try {
    const response = await fetch("https://backend-09d7.onrender.com/api/v1/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log("REGISTER RESPONSE", data);

    if (!response.ok) {
      return {
        error: data.error || "Failed to register.",
      };
    }

    if (data.token) {
      localStorage.setItem("authToken", data.token);
    }

    return {
      success: data.message || "Registration successful!",
    };
  } catch (err) {
    console.error("Register error:", err);
    return { error: "Something went wrong. Please try again." };
  }
};
