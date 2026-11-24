
"use client";

import { useActionState } from "react";
import { submitRequest } from "../actions";

const initialState = {
    message: "",
    success: false,
};

export default function RequestForm() {
    const [state, formAction, pending] = useActionState(
        submitRequest,
        initialState
    );

    return (
        <form action={formAction} style={{ maxWidth: "400px" }}>
            <label>Ваше ім'я:</label>
            <input
                type="text"
                name="name"
                placeholder="Введіть ім'я"
                required
                style={inputStyle}
            />

            <label>Email:</label>
            <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                required
                style={inputStyle}
            />

            <label>Назва книги:</label>
            <input
                type="text"
                name="book"
                placeholder="Яку книгу бажаєте?"
                required
                style={inputStyle}
            />

            <button type="submit" disabled={pending}>
                {pending ? "Надсилання..." : "Надіслати заявку"}
            </button>

            {state.message && (
                <p style={{ marginTop: "15px" }}>
                    {state.message}
                </p>
            )}
        </form>
    );
}

const inputStyle = {
    display: "block",
    width: "100%",
    padding: "10px",
    margin: "8px 0 18px",
    border: "1px solid #ccc",
    borderRadius: "5px",
};
