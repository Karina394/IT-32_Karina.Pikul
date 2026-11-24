import RequestForm from "../components/RequestForm";

export default function FormPage() {
    return (
        <main style={{ padding: "40px" }}>
            <h1>Заявка на книгу</h1>

            <p style={{ margin: "15px 0 25px" }}>
                Заповніть форму, щоб залишити заявку.
            </p>

            <RequestForm />
        </main>
    );
}
