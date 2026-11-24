
"use client";

export default function Error({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main style={{ padding: "40px" }}>
            <h2>Сталася помилка!</h2>
            <p>Не вдалося завантажити каталог книг.</p>

            <button
                onClick={() => reset()}
                style={{
                    marginTop: "15px",
                    padding: "10px 20px",
                    cursor: "pointer",
                }}
            >
                Спробувати ще раз
            </button>
        </main>
    );
}
