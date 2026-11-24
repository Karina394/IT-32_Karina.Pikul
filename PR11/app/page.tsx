import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.label}>ТВОЯ ЕЛЕКТРОННА БІБЛІОТЕКА</p>

        <h1>
          Відкривай нові світи
          <br />
          разом із BookSpace
        </h1>

        <p className={styles.description}>
          Знаходь цікаві книги, досліджуй нові жанри
          та обирай наступну історію для читання.
        </p>

        <Link href="/catalog" className={styles.button}>
          Переглянути каталог →
        </Link>
      </section>

      <section className={styles.info}>
        <h2>Твій світ книг</h2>

        <div className={styles.cards}>
          <article className={styles.card}>
            <h3>Великий каталог</h3>
            <p>Знаходь книги за назвою та автором.</p>
          </article>

          <article className={styles.card}>
            <h3>Зручний пошук</h3>
            <p>Швидко знаходь потрібні видання.</p>
          </article>

          <article className={styles.card}>
            <h3>Заявка на книгу</h3>
            <p>Надсилай заявку на цікаву тобі книгу.</p>
          </article>
        </div>
      </section>
    </main>
  );
}