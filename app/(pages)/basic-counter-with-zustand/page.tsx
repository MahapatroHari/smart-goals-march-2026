'use client'
import { useStore } from "@/context/store"
import styles from './page.module.scss'

const CounterPage = () => {
    const { count, increment, decrement, reset } = useStore()

    return (
        <div className={styles.container}>
            <div className={styles.counterCard}>
                <h1 className={styles.title}>Interactive Counter</h1>
                <p className={styles.count}>{count}</p>
                <div className={styles.buttons}>
                    <button onClick={decrement} className={`${styles.button} ${styles.decrement}`}>-</button>
                    <button onClick={increment} className={`${styles.button} ${styles.increment}`}>+</button>
                </div>
                <button onClick={reset} className={`${styles.button} ${styles.reset}`}>Reset</button>
            </div>
        </div>
    )
}

export default CounterPage
