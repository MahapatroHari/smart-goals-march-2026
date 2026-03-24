import styles from './Footer.module.scss'

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>&copy; {new Date().getFullYear()} Smart Goals. All rights reserved.</p>
        </footer>
    )
}

export default Footer
