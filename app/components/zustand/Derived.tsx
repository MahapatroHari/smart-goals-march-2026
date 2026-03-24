'use client'
import { useStore } from '@/context/store'
import styles from './styles.module.scss'

const Derived = () => {
    const isActive = useStore((state) => state.isActive)
    const count = useStore((state) => state.count)

    const userStatus = isActive ? 'User is Active ✅' : 'User is Inactive ❌'
    const countStatus = count > 5 ? 'Count is High' : 'Count is Low'

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Derived/Computed Component</h2>
            <p>{userStatus}</p>
            <p>{countStatus}</p>
        </div>
    )
}

export default Derived
