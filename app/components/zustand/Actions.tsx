'use client'
import { useStore } from '@/context/store'
import styles from './styles.module.scss'

const Actions = () => {
    const increment = useStore((state) => state.increment)
    const decrement = useStore((state) => state.decrement)
    const setName = useStore((state) => state.setName)
    const toggleStatus = useStore((state) => state.toggleStatus)
    const name = useStore((state) => state.name)

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Actions Component</h2>
            <div className={styles.actions}>
                <button onClick={increment} className={styles.incrementButton}>Increment</button>
                <button onClick={decrement} className={styles.resetButton}>Decrement</button>
            </div>
            <div className={styles.actions}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                />
                <button onClick={toggleStatus}>Toggle Status</button>
            </div>
        </div>
    )
}

export default Actions
