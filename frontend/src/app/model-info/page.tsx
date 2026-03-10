import styles from "./model.module.css";
import React from 'react';

export default function ModelInfoPage() {
  return (
    <div className={`container ${styles.modelContainer}`}>
      
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.sysIntelligence}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
          SYSTEM INTELLIGENCE
        </div>
        <h1 className={styles.pageTitle}>Model Information</h1>
        <p className={styles.pageSubtitle}>
          Detailed insights into the <strong>Custom 5-Layer CNN</strong> architecture, training<br/>dynamics, and core dataset distribution.
        </p>
      </div>

      {/* Top Grid: Architecture & Dataset */}
      <div className={styles.topGrid}>
        
        {/* Architecture Card */}
        <div className={styles.archCard}>
          <div className={styles.archGraphic}>
             {/* Abstract architecture blocks graphic */}
             <div className={styles.graphBlock} style={{ width: '40px', height: '40px', background: '#A7F3D0', borderRadius: '4px', position: 'absolute', top: '20%', left: '40%' }}></div>
             <div className={styles.graphBlock} style={{ width: '40px', height: '40px', background: '#6EE7B7', borderRadius: '4px', position: 'absolute', top: '20%', left: '55%' }}></div>
             <div className={styles.graphBlock} style={{ width: '40px', height: '40px', background: '#34D399', borderRadius: '4px', position: 'absolute', top: '50%', left: '47.5%' }}></div>
             <div className={styles.graphBlock} style={{ width: '40px', height: '40px', background: 'var(--primary-green)', borderRadius: '4px', position: 'absolute', top: '80%', left: '47.5%' }}></div>
          </div>
          <div className={styles.archContent}>
            <div className={styles.archHeader}>
              <div>
                <h2>Custom CNN Architecture</h2>
                <div className={styles.coreTag}>PYTORCH PRODUCTION CORE</div>
              </div>
              <div className={styles.activePill}>ACTIVE MODEL</div>
            </div>
            <p className={styles.archQuote}>
              &quot;A robust 5-layer Convolutional Neural Network built for agricultural imagery, optimizing feature extraction and classification across 33 distinct plant pathologies.&quot;
            </p>
            <div className={styles.metricsRow}>
              <div className={styles.metricItem}>
                <div className={styles.metricLabel}>PARAMETERS</div>
                <div className={styles.metricValue}>6.3M</div>
              </div>
              <div className={styles.metricItem}>
                <div className={styles.metricLabel}>FLOPS</div>
                <div className={styles.metricValue}>2.03B</div>
              </div>
              <div className={styles.metricItem}>
                <div className={styles.metricLabel}>TOP-1 ACC</div>
                <div className={styles.metricValue}>97.5%</div>
              </div>
              <div className={styles.metricItem}>
                <div className={styles.metricLabel}>LATENCY</div>
                <div className={styles.metricValue}>25ms</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Intelligence Card */}
        <div className={styles.datasetCard}>
          <div className={styles.datasetIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
          </div>
          <h2>Dataset Intelligence</h2>
          <p>Comprehensive training on multi-spectral agricultural imagery including rare pathology markers.</p>
          <div className={styles.dataTotal}>
            <h3>40K+</h3>
            <span>LABELED IMAGES</span>
          </div>
          <div className={styles.dataBreakdown}>
            <div className={styles.dataRow}>
              <span>TRAIN</span>
              <strong>32,000</strong>
            </div>
            <div className={styles.dataRow}>
              <span>VALID</span>
              <strong>4,000</strong>
            </div>
            <div className={styles.dataRow}>
              <span>TEST</span>
              <strong>4,000</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Section Header: Training Dynamics */}
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleWrap}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          <h2>Training Dynamics</h2>
        </div>
        <div className={styles.lastSync}>● LAST SYNC 2H AGO</div>
      </div>
      <p className={styles.sectionSub}>PERFORMANCE METRICS ACROSS 50 EPOCHS</p>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {/* Loss Chart */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartTitle}>TRAINING & VALIDATION LOSS</div>
            <div className={styles.legend}>
              <span className={styles.legendTrain}>● TRAIN</span>
              <span className={styles.legendValid}>● VALID</span>
            </div>
          </div>
          <div className={styles.chartArea}>
            {/* Dynamic curve representing 50 epochs */}
            <svg viewBox="0 0 400 150" width="100%" height="150" preserveAspectRatio="none">
              <path d="M0.0,10.5 L8.2,71.2 L16.3,94.1 L24.5,107.2 L32.7,115.7 L40.8,119.8 L49.0,124.1 L57.1,126.7 L65.3,128.2 L73.5,130.1 L81.6,131.2 L89.8,132.8 L98.0,133.3 L106.1,135.4 L114.3,135.0 L122.4,135.7 L130.6,136.9 L138.8,137.2 L146.9,137.7 L155.1,138.3 L163.3,137.9 L171.4,138.5 L179.6,139.7 L187.8,138.7 L195.9,139.7 L204.1,138.7 L212.2,139.7 L220.4,140.0 L228.6,140.2 L236.7,140.4 L244.9,141.0 L253.1,141.0 L261.2,140.5 L269.4,140.4 L277.6,141.8 L285.7,141.3 L293.9,141.0 L302.0,140.3 L310.2,142.1 L318.4,140.8 L326.5,141.2 L334.7,141.9 L342.9,141.8 L351.0,141.9 L359.2,142.0 L367.3,141.4 L375.5,141.8 L383.7,142.6 L391.8,141.2 L400.0,141.8" fill="none" stroke="var(--primary-green)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0.0,61.9 L8.2,97.1 L16.3,114.9 L24.5,125.1 L32.7,125.6 L40.8,127.2 L49.0,135.0 L57.1,136.8 L65.3,135.8 L73.5,137.4 L81.6,136.5 L89.8,140.0 L98.0,138.2 L106.1,139.5 L114.3,138.2 L122.4,140.6 L130.6,140.7 L138.8,142.2 L146.9,137.0 L155.1,138.9 L163.3,141.0 L171.4,140.6 L179.6,134.0 L187.8,135.9 L195.9,142.5 L204.1,142.7 L212.2,140.5 L220.4,140.7 L228.6,143.5 L236.7,141.8 L244.9,142.4 L253.1,143.0 L261.2,142.3 L269.4,140.7 L277.6,141.0 L285.7,142.0 L293.9,144.0 L302.0,142.7 L310.2,139.1 L318.4,143.1 L326.5,143.3 L334.7,142.8 L342.9,139.5 L351.0,139.8 L359.2,143.2 L367.3,143.5 L375.5,140.8 L383.7,137.2 L391.8,141.8 L400.0,139.6" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className={styles.chartFooter}>
            <div>
              <div className={styles.metricVal}>0.109</div>
              <div className={styles.metricDesc}>CURRENT TRAIN LOSS</div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div className={styles.metricVal} style={{color: '#F59E0B'}}>0.138</div>
              <div className={styles.metricDesc}>CURRENT VALID LOSS</div>
            </div>
          </div>
        </div>

        {/* Accuracy Chart */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartTitle}>SYSTEM ACCURACY MAP</div>
            <div className={styles.legend}>
              <span className={styles.legendTrain}>● TRAIN</span>
              <span className={styles.legendValid} style={{color: '#34D399'}}>● VALID</span>
            </div>
          </div>
          <div className={styles.chartArea}>
            <svg viewBox="0 0 400 150" width="100%" height="150" preserveAspectRatio="none">
              <path d="M0.0,135.6 L8.2,81.1 L16.3,58.3 L24.5,45.2 L32.7,36.6 L40.8,32.3 L49.0,28.0 L57.1,25.4 L65.3,24.1 L73.5,21.4 L81.6,20.4 L89.8,18.7 L98.0,18.1 L106.1,15.9 L114.3,15.8 L122.4,15.2 L130.6,14.4 L138.8,13.8 L146.9,13.4 L155.1,12.5 L163.3,12.8 L171.4,12.4 L179.6,11.0 L187.8,11.9 L195.9,10.6 L204.1,11.8 L212.2,10.7 L220.4,10.5 L228.6,10.3 L236.7,10.0 L244.9,9.5 L253.1,9.4 L261.2,10.0 L269.4,10.2 L277.6,8.9 L285.7,9.1 L293.9,9.3 L302.0,9.7 L310.2,8.4 L318.4,9.3 L326.5,8.8 L334.7,8.2 L342.9,8.2 L351.0,8.4 L359.2,8.0 L367.3,8.6 L375.5,8.6 L383.7,7.5 L391.8,8.8 L400.0,8.2" fill="none" stroke="var(--primary-green)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0.0,95.6 L8.2,57.9 L16.3,37.3 L24.5,27.6 L32.7,28.0 L40.8,24.1 L49.0,16.3 L57.1,14.9 L65.3,16.6 L73.5,13.4 L81.6,15.4 L89.8,10.8 L98.0,12.6 L106.1,12.7 L114.3,12.5 L122.4,10.2 L130.6,10.1 L138.8,8.9 L146.9,13.2 L155.1,11.4 L163.3,9.5 L171.4,9.2 L179.6,14.5 L187.8,13.9 L195.9,7.5 L204.1,8.0 L212.2,10.1 L220.4,9.3 L228.6,7.4 L236.7,8.8 L244.9,7.9 L253.1,6.9 L261.2,6.2 L269.4,9.0 L277.6,8.7 L285.7,6.9 L293.9,6.4 L302.0,8.0 L310.2,10.1 L318.4,7.2 L326.5,6.8 L334.7,7.6 L342.9,8.5 L351.0,10.0 L359.2,6.7 L367.3,6.6 L375.5,8.9 L383.7,10.8 L391.8,7.6 L400.0,9.2" fill="none" stroke="#34D399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className={styles.chartFooter}>
            <div>
              <div className={styles.metricVal}>97.0%</div>
              <div className={styles.metricDesc}>TRAINING PEAK</div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div className={styles.metricVal} style={{color: '#34D399'}}>97.5%</div>
              <div className={styles.metricDesc}>VALIDATION PEAK</div>
            </div>
          </div>
        </div>
      </div>

      {/* Classification Matrix */}
      <div className={styles.sectionHeader} style={{marginTop: '60px'}}>
        <div className={styles.sectionTitleWrap}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          <h2>Classification Matrix</h2>
        </div>
      </div>
      <p className={styles.sectionSub}>33 DEFINED AGRICULTURAL TAXONOMIES</p>
      
      <div className={styles.matrixGrid}>
        {/* Mocking a few classes as pills */}
        {[
          'Apple___Apple_scab',
          'Apple___Black_rot',
          'Apple___Cedar_apple_rust',
          'Apple___healthy',
          'Cherry_(including_sour)___Powdery_mildew',
          'Cherry_(including_sour)___healthy',
          'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
          'Corn_(maize)___Common_rust_',
          'Corn_(maize)___Northern_Leaf_Blight',
          'Corn_(maize)___healthy',
          'Grape___Black_rot',
          'Grape___Esca_(Black_Measles)',
          'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
          'Grape___healthy',
          'Peach___Bacterial_spot',
          'Peach___healthy',
          'Pepper,_bell___Bacterial_spot',
          'Pepper,_bell___healthy',
          'Potato___Early_blight',
          'Potato___Late_blight',
          'Potato___healthy',
          'Strawberry___Leaf_scorch',
          'Strawberry___healthy',
          'Tomato___Bacterial_spot',
          'Tomato___Early_blight',
          'Tomato___Late_blight',
          'Tomato___Leaf_Mold',
          'Tomato___Septoria_leaf_spot',
          'Tomato___Spider_mites Two-spotted_spider_mite',
          'Tomato___Target_Spot',
          'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
          'Tomato___Tomato_mosaic_virus',
          'Tomato___healthy'
        ].map((cls, idx) => (
          <div key={idx} className={styles.classPill}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--primary-green)'}}>
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            {cls}
          </div>
        ))}
      </div>

      {/* API Config */}
      <div className={styles.sectionHeader} style={{marginTop: '60px'}}>
        <div className={styles.sectionTitleWrap}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          <h2>API Documentation</h2>
        </div>
      </div>
      <p className={styles.sectionSub}>DEVELOPER INTEGRATION REFERENCE</p>

      <div className={styles.apiGrid}>
        <div className={styles.apiEndpointCard}>
          <div className={styles.endpointTitle}>PREDICTION ENDPOINT</div>
          <div className={styles.endpointUrl}>
            <span className={styles.method}>POST</span>
            <code>http://localhost:8000/predict</code>
          </div>
          <p className={styles.endpointDesc}>Upload an image for instant plant pathology analysis.</p>
          <div className={styles.paramsGrid}>
            <div className={styles.paramBox}>
              <div className={styles.paramLabel}>CONTENT-TYPE</div>
              <div className={styles.paramValue}>multipart/form-data</div>
            </div>
            <div className={styles.paramBox}>
              <div className={styles.paramLabel}>INPUT PARAMETER</div>
              <div className={styles.paramValue}>'file' (Image)</div>
            </div>
          </div>
          <div className={styles.rateLimit}>
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
             RATE LIMIT: 5 REQUESTS PER MINUTE PER IP
          </div>
        </div>
        
        <div className={styles.apiResponseCard}>
          <div className={styles.responseTitle}>SAMPLE JSON RESPONSE</div>
          <pre className={styles.jsonBlock}>
{`{
  "class": "Tomato___Late_blight",
  "confidence": 0.985
}`}
          </pre>
        </div>
      </div>

    </div>
  );
}
