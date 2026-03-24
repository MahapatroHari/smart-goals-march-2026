'use client'
import { useStore } from '@/context/store'
import styles from './styles.module.scss'

const Display = () => {
    const count = useStore((state) => state.count)
    const name = useStore((state) => state.name)
    const isActive = useStore((state) => state.isActive)

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Display Component</h2>
            <p>Count: {count}</p>
            <p>Name: {name}</p>
            <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
        </div>
    )
}

export default Display
