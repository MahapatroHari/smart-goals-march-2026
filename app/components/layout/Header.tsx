'use client'
import Link from 'next/link'
import ThemeSwitch from '../theme/ThemeSwitch'
import styles from './Header.module.scss'

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href="/">Smart Goals</Link>
            </div>
            <nav className={styles.nav}>
                <Link href="/">Home</Link>
                <Link href="/basic-counter-with-zustand">Basic Counter</Link>
                <Link href="/zustand-dashboard">Zustand Dashboard</Link>
                <ThemeSwitch />
            </nav>
        </header>
    )
}

export default Header
