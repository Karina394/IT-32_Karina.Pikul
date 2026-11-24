
"use client";

import { useState } from "react";

type Book = {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
};

export default function Filter({ books }: { books: Book[] }) {
    const [search, setSearch] = useState("");

    const filteredBooks = books.filter((book) =>
        `${book.title} ${book.author_name?.join(" ") || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <section>
            <input
                type="text"
                placeholder="Пошук книги або автора..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    width: "100%",
                    padding: "12px",
                    margin: "20px 0",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                }}
            />

            <p style={{ marginBottom: "15px" }}>
                Знайдено книг: {filteredBooks.length}
            </p>

            <div style={{ display: "grid", gap: "15px" }}>
                {filteredBooks.map((book) => (
                    <article
                        key={book.key}
                        style={{
                            background: "white",
                            padding: "20px",
                            border: "1px solid #ddd",
                            borderRadius: "5px",
                        }}
                    >
                        <h2>{book.title}</h2>
                        <p>
                            Автор: {book.author_name?.join(", ") || "Невідомий автор"}
                        </p>
                        <p>
                            Рік видання: {book.first_publish_year || "Невідомо"}
                        </p>
                    </article>
                ))}
            </div>

            {filteredBooks.length === 0 && <p>Книг не знайдено.</p>}
        </section>
    );
}
