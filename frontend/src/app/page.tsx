import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`${styles.heroContent} container`}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            NEXT-GEN AGRICULTURE
          </div>
          <h1 className={styles.title}>
            Advanced Crop Disease<br />
            Detection with <span className={styles.textGreen}>AgroVision AI</span>
          </h1>
          <p className={styles.subtitle}>
            Empowering farmers with state-of-the-art Deep Learning to identify diseases across 33 unique plant classes instantly. Secure your harvest with precision technology.
          </p>
          <div className={styles.heroActions}>
            <Link href="/prediction" className="btn-primary" style={{ padding: '16px 32px', fontSize: '16px', borderRadius: '8px' }}>
              Start Prediction
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/model-info" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '16px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.8)' }}>
              Explore Model Insights
            </Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '-40px', position: 'relative', zIndex: 10 }}>
        {/* Disclaimer Banner */}
        <div className={styles.disclaimer}>
          <div className={styles.disclaimerIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div className={styles.disclaimerText}>
            <h4>APPLICATION DISCLAIMER</h4>
            <p>This AI-based crop disease prediction system is intended for informational purposes only. It should not replace professional agricultural advice. Always consult a certified agronomist or plant specialist before applying treatments.</p>
          </div>
          <button className={styles.acknowledgeBtn}>Acknowledge</button>
        </div>

        {/* How It Works Section */}
        <section className={styles.howItWorks}>
          <div className={styles.imageWrapper}>
            {/* Realistically, there would be a real drone image here. We use a placeholder div that acts like one for demo purposes, or an unsplash image */}
            <div className={styles.droneImagePlaceholder}>
               <Image unoptimized src="https://images.unsplash.com/photo-1559884743-74a57598c6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Drone over crop field" layout="fill" objectFit="cover" />
            </div>
          </div>
          
          <div className={styles.howContent}>
            <h2>How AgroVision Works</h2>
            <p>Our state-of-the-art Deep Learning model has been meticulously trained on hundreds of thousands of high-resolution images. This extensive dataset allows our AI to accurately detect diseases across 33 different plant classes with professional-grade precision.</p>
            <p>By simply uploading a clear photo of your plant leaves, you receive instant diagnostic insights. Our system analyzes visual patterns, discoloration, and structural changes to pinpoint issues before they devastate your yield.</p>
            
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>33+</h3>
                <span>PLANT CLASSES</span>
              </div>
              <div className={styles.statCard}>
                <h3>97.5%</h3>
                <span>MODEL ACCURACY</span>
              </div>
              <div className={styles.statCard}>
                <h3>Instant</h3>
                <span>PROCESSING</span>
              </div>
              <div className={styles.statCard}>
                <h3>Global</h3>
                <span>DATASET</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
