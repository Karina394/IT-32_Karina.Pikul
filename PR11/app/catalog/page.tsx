
import Filter from "../components/Filter";

type Book = {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
};

async function getBooks(): Promise<Book[]> {
    const response = await fetch(
        "https://openlibrary.org/search.json?q=javascript&limit=10"
    );

    if (!response.ok) {
        throw new Error("Не вдалося завантажити книги");
    }

    const data = await response.json();

    return data.docs;
}

export default async function CatalogPage() {
    const books = await getBooks();

    return (
        <main style={{ padding: "40px" }}>
            <h1>Каталог книг</h1>

            <p style={{ margin: "15px 0" }}>
                Книги про JavaScript з Open Library.
            </p>

            <Filter books={books} />
        </main>
    );
}
