
"use server";

export async function submitRequest(
    prevState: { message: string; success: boolean },
    formData: FormData
) {
    const name = formData.get("name");
    const email = formData.get("email");
    const book = formData.get("book");

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof book !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !book.trim()
    ) {
        return {
            message: "Заповніть усі поля правильно!",
            success: false,
        };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return {
            message: "Введіть правильну електронну адресу!",
            success: false,
        };
    }

    return {
        message: "Заявку успішно надіслано!",
        success: true,
    };
}
