import styles from './page.module.scss'
import Link from 'next/link'

const Page = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Welcome to Smart Goals</h1>
        <p className={styles.subtitle}>
          This website is a playground for demonstrating various web development techniques and best practices.
          Explore the different pages to see examples of state management with Zustand, theme switching, and more.
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.features}>
          <div className={styles.feature}>
            <h2 className={styles.featureTitle}>Interactive Counter</h2>
            <p className={styles.featureDescription}>A simple counter to demonstrate basic state management.</p>
            <Link href="/basic-counter-with-zustand" className={styles.featureLink}>
              Try it now
            </Link>
          </div>
          <div className={styles.feature}>
            <h2 className={styles.featureTitle}>Zustand Dashboard</h2>
            <p className={styles.featureDescription}>A dashboard showcasing advanced Zustand features.</p>
            <Link href="/zustand-dashboard" className={styles.featureLink}>
              Check it out
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Page
