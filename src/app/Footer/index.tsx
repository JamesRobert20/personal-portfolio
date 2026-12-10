'use client'

import styles from './Footer.module.scss'

export default function Footer() {
    const year = new Date().getFullYear()
    return (
        <footer className={styles.footer}>
            <p className={styles.copyright}>
                &copy; {year} James Robert. All rights reserved.
            </p>
        </footer>
    )
}
