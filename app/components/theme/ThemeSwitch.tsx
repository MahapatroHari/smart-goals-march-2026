'use client'

import { useTheme } from './ThemeProvider'
import styles from './ThemeSwitch.module.scss'

const ThemeSwitch = () => {
    const { theme, toggleTheme } = useTheme()

    return (
        <button onClick={toggleTheme} className={styles.switch}>
            {theme === 'light' ? '🌙' : '☀️'}
        </button>
    )
}

export default ThemeSwitch
