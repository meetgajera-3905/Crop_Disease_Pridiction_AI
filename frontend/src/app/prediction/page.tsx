"use client";

import styles from "./page.module.css";
import React, { useState } from 'react';
import { getDiseaseInfo, DiseaseInfo } from './diseaseInfo';

export default function PredictionPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<{ class: string, confidence: number } | null>(null);
  const [diseaseInfo, setDiseaseInfo] = useState<DiseaseInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setDiseaseInfo(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);
    setPrediction(null);
    setDiseaseInfo(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction");
      }

      const data = await response.json();
      setPrediction(data);
      if (data && data.class) {
        setDiseaseInfo(getDiseaseInfo(data.class));
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during diagnosis.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!prediction || !diseaseInfo) return;

    const reportContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Crop Health Prediction Report</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            background-color: #f8f9fa;
        }
        .report-header {
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 20px;
            border-bottom: 2px solid #15d865;
        }
        .report-title {
            color: #1a4d2e;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .report-date {
            color: #6c757d;
            font-size: 14px;
        }
        .card {
            background: #fff;
            border-radius: 8px;
            padding: 24px;
            margin-bottom: 24px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            border-left: 4px solid #15d865;
        }
        .card-title {
            margin-top: 0;
            color: #1a4d2e;
            font-size: 18px;
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
        }
        .result-highlight {
            font-size: 24px;
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 5px;
        }
        .confidence-bar {
            background-color: #e9ecef;
            border-radius: 4px;
            height: 12px;
            width: 100%;
            margin-top: 8px;
            overflow: hidden;
        }
        .confidence-fill {
            background-color: #15d865;
            height: 100%;
        }
        .footer {
            text-align: center;
            margin-top: 40px;
            color: #6c757d;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="report-header">
        <h1 class="report-title">AgroVision AI - Crop Health Report</h1>
        <div class="report-date">Generated on: ${new Date().toLocaleString()}</div>
    </div>

    <div class="card">
        <h2 class="card-title">Diagnosis Overview</h2>
        <div class="result-highlight">${diseaseInfo.class_name}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
            <span style="font-weight: 600;">Confidence Level:</span>
            <span style="color: #15d865; font-weight: bold;">${(prediction.confidence * 100).toFixed(1)}%</span>
        </div>
        <div class="confidence-bar">
            <div class="confidence-fill" style="width: ${prediction.confidence * 100}%"></div>
        </div>
    </div>

    <div class="card">
        <h2 class="card-title">Pathogen Analysis</h2>
        <p>${diseaseInfo.disease_reason.replace(/\n/g, '<br/>')}</p>
    </div>

    <div class="card">
        <h2 class="card-title">Action Protocol & Suggested Solution</h2>
        <p style="white-space: pre-wrap;">${diseaseInfo.suggested_solution}</p>
    </div>

    <div class="footer">
        <p>This report was automatically generated by AgroVision AI.</p>
        <p>Disclaimer: This AI-based crop disease prediction system is intended for informational purposes only. It should not replace professional agricultural advice.</p>
    </div>
</body>
</html>`;

    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Crop_Health_Report_${diseaseInfo.class_name.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`container ${styles.predictionContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Crop Health Prediction</h1>
        <p className={styles.pageSubtitle}>
          Upload a photo of your crop to identify potential diseases and receive professional treatment advice.
          <br/>
          <span style={{ fontSize: '0.9em', display: 'block', marginTop: '8px' }}>
            <strong>Note:</strong> For best results, upload an image of a <strong>single detached leaf</strong> rather than a leaf attached to the plant.
          </span>
        </p>
      </div>

      <div className={styles.grid}>
        {/* Left Column - Upload Section */}
        <div className={styles.uploadColumn}>
          {/* Upload Card */}
          <div className={styles.uploadWrapper}>
            <div className={styles.uploadArea} style={{ position: 'relative' }}>
              {previewUrl ? (
                <img src={previewUrl} alt="Crop preview" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, borderRadius: '8px', zIndex: 1 }} />
              ) : null}
              <div style={{ position: 'relative', zIndex: 2, background: previewUrl ? 'rgba(255,255,255,0.8)' : 'transparent', padding: '16px', borderRadius: '8px' }}>
                <div className={styles.uploadIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
                <h3>{previewUrl ? 'Change Image' : 'Upload Crop Image'}</h3>
                <p>Drag and drop or click to select a JPG/PNG<br/>file (max 10MB)</p>
                <input 
                  type="file" 
                  accept="image/jpeg, image/png" 
                  onChange={handleFileChange} 
                  style={{ display: 'none' }} 
                  id="fileInput" 
                />
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '16px' }} 
                  onClick={() => document.getElementById('fileInput')?.click()}
                >
                  Select Image
                </button>
              </div>
            </div>
            <button 
              className={styles.analyzeBtn} 
              onClick={handleAnalyze} 
              disabled={!selectedFile || loading}
              style={{ opacity: (!selectedFile || loading) ? 0.6 : 1, cursor: (!selectedFile || loading) ? 'not-allowed' : 'pointer' }}
            >
              {loading ? (
                 <span>Loading Data...</span>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  Analyze Plant Health
                </>
              )}
            </button>
            {error && <div style={{ color: 'red', marginTop: '16px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
          </div>
        </div>

        {/* Right Column - Results Section */}
        <div className={styles.resultsColumn}>
          {/* Diagnosis Agent Card */}
          <div className={styles.agentCard} style={{ opacity: prediction ? 1 : 0.6 }}>
            <div className={styles.agentHeader}>
              <div className={styles.agentInfo}>
                <div className={styles.agentIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 12 2zm0 2a2 2 0 0 0 0 4 2 2 0 0 0 0-4zm-3 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
                  </svg>
                </div>
                <div>
                  <h3 className={styles.agentTitle}>AI Diagnosis Agent</h3>
                  <div className={styles.activeStream}>
                    <span className={styles.pulseDot} style={{ animation: loading ? 'pulse 1s infinite' : 'none' }}></span>
                    {loading ? 'ANALYZING...' : (prediction ? 'RESULTS READY' : 'WAITING FOR INPUT')}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.diagnosisBody}>
              {/* Classification */}
              <div className={styles.resultRow}>
                <div className={styles.rowIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <div className={styles.rowContent}>
                  <div className={styles.label}>CLASSIFICATION</div>
                  <h3 className={styles.value}>{diseaseInfo ? diseaseInfo.class_name : '---'}</h3>
                </div>
              </div>

              {/* Confidence */}
              <div className={styles.resultRow}>
                <div className={styles.rowIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                </div>
                <div className={styles.rowContent} style={{ width: '100%' }}>
                  <div className={styles.confidenceHeader}>
                    <div className={styles.label}>CONFIDENCE LEVEL</div>
                    <div className={styles.confidenceValue}>{prediction ? `${(prediction.confidence * 100).toFixed(1)}%` : '--%'}</div>
                  </div>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: prediction ? `${prediction.confidence * 100}%` : '0%' }}></div>
                  </div>
                </div>
              </div>

              {/* Pathogen Analysis / Disease Reason */}
              <div className={styles.resultRow}>
                <div className={styles.rowIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <div className={styles.rowContent}>
                  <div className={styles.label}>PATHOGEN ANALYSIS</div>
                  <div className={styles.analysisBox}>
                    {diseaseInfo ? diseaseInfo.disease_reason : 'Upload an image and run analysis to view detailed pathogen insights.'}
                  </div>
                </div>
              </div>

              {/* Action Protocol / Suggested Solution */}
              <div className={styles.resultRow}>
                <div className={styles.rowIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <div className={styles.rowContent}>
                  <div className={styles.label}>ACTION PROTOCOL</div>
                  <div className={styles.protocolList}>
                    {diseaseInfo ? (
                      <div className={styles.protocolItem}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {diseaseInfo.suggested_solution}
                      </div>
                    ) : (
                       <div className={styles.protocolItem} style={{ color: '#9CA3AF' }}>
                         Awaiting analysis...
                       </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnosis Summary Banner */}
          {prediction && (
            <div className={styles.summaryBanner}>
              <div className={styles.summaryHeader}>
                <div className={styles.summaryIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <h3 className={styles.summaryTitle}>Diagnosis Summary</h3>
              </div>
              <p className={styles.summaryText}>
                Your crop is showing indicators of <strong>{diseaseInfo?.class_name ? diseaseInfo.class_name : 'an unknown condition'}</strong>. Follow the action protocol to manage plant health.
              </p>
              <div className={styles.summaryActions}>
                <button className={`btn-primary ${styles.downloadBtn}`} onClick={handleDownloadReport}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  Download Full Report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
