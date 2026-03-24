'use client'
import { useStore } from '@/context/store'
import styles from './styles.module.scss'

const Reset = () => {
    const reset = useStore((state) => state.reset)

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Reset Component</h2>
            <button onClick={reset} className={styles.resetButton}>Reset</button>
        </div>
    )
}

export default Reset
