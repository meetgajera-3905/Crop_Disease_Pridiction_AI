import styles from "./Footer.module.css";
import React from "react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerLogo}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 19H19V21H5V19ZM13.84 8.28L15.25 6.87L11 2.62L6.75 6.87L8.16 8.28L11 5.44V15H13V5.44L13.84 8.28ZM19 13V17H5V13H3V17C3 18.1 3.9 19 5 19H19C20.1 19 21 18.1 21 17V13H19Z" fill="var(--primary-green)"/>
          </svg>
          <strong>AgroVision <span style={{color: 'var(--primary-green)'}}>AI</span></strong>
        </div>
        <p>© 2024 AgroVision AI. Advancing sustainable farming through computer vision.</p>
      </div>
    </footer>
  );
}
