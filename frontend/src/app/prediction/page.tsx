"use client";

import styles from "./page.module.css";
import React, { useState } from 'react';

type PredictionResult = {
  class: string;
  class_name?: string;
  confidence: number;
  reason: string;
  solution: string;
  alert: boolean;
  frame_number?: number;
};

type VideoResponse = {
  total_frames: number;
  sampled_frames: number;
  predictions: PredictionResult[];
};

export default function PredictionPage() {
  const [uploadType, setUploadType] = useState<"image" | "video">("image");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [videoResult, setVideoResult] = useState<VideoResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);

      if (file.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        setPreviewUrl(null);
      }

      setPrediction(null);
      setVideoResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);
    setPrediction(null);
    setVideoResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const endpoint = uploadType === "image" ? "predict" : "predict-video";

      const response = await fetch(`http://localhost:8000/${endpoint}`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction");
      }

      const data = await response.json();

      if (uploadType === "image") {
        setPrediction(data as PredictionResult);
        if (data.alert) {
          alert("Disease is out of the trained classes or confidence is low.");
        }
      } else {
        const videoData = data as VideoResponse;
        setVideoResult(videoData);

        if (videoData.predictions.some((item) => item.alert)) {
          alert("Some frames are out of the trained disease classes or have low confidence.");
        }
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during diagnosis.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!prediction) return;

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
      <div class="result-highlight">${prediction.class_name || prediction.class}</div>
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
    <p>${prediction.reason.replace(/\n/g, '<br/>')}</p>
    </div>

    <div class="card">
        <h2 class="card-title">Action Protocol & Suggested Solution</h2>
    <p style="white-space: pre-wrap;">${prediction.solution}</p>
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
    link.download = `Crop_Health_Report_${(prediction.class_name || prediction.class).replace(/\s+/g, '_')}.html`;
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
          Upload an image or video of your crop to identify diseases and get solution guidance.
          <br/>
          <span style={{ fontSize: '0.9em', display: 'block', marginTop: '8px' }}>
            <strong>Note:</strong> For best results, keep the leaf clearly visible and well-lit.
          </span>
        </p>
      </div>

      <div className={styles.grid}>
        {/* Left Column - Upload Section */}
        <div className={styles.uploadColumn}>
          {/* Upload Card */}
          <div className={styles.uploadWrapper}>
            <div className={styles.modeSwitch}>
              <button
                type="button"
                className={`${styles.modeBtn} ${uploadType === "image" ? styles.modeBtnActive : ""}`}
                onClick={() => {
                  setUploadType("image");
                  setSelectedFile(null);
                  setPreviewUrl(null);
                  setPrediction(null);
                  setVideoResult(null);
                }}
              >
                Image
              </button>
              <button
                type="button"
                className={`${styles.modeBtn} ${uploadType === "video" ? styles.modeBtnActive : ""}`}
                onClick={() => {
                  setUploadType("video");
                  setSelectedFile(null);
                  setPreviewUrl(null);
                  setPrediction(null);
                  setVideoResult(null);
                }}
              >
                Video
              </button>
            </div>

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
                <h3>{selectedFile ? 'Change File' : `Upload Crop ${uploadType === "image" ? "Image" : "Video"}`}</h3>
                <p>
                  {uploadType === "image"
                    ? 'Select JPG/PNG image file (max 10MB)'
                    : 'Select MP4/MOV/AVI video file'}
                </p>
                <input 
                  type="file" 
                  accept={uploadType === "image" ? "image/jpeg, image/png" : "video/mp4,video/quicktime,video/x-msvideo"}
                  onChange={handleFileChange} 
                  style={{ display: 'none' }} 
                  id="fileInput" 
                />
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '16px' }} 
                  onClick={() => document.getElementById('fileInput')?.click()}
                >
                  Select File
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
                  Analyze {uploadType === "image" ? "Image" : "Video"}
                </>
              )}
            </button>
            {error && <div style={{ color: 'red', marginTop: '16px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
          </div>
        </div>

        {/* Right Column - Results Section */}
        <div className={styles.resultsColumn}>
          {/* Diagnosis Agent Card */}
          <div className={styles.agentCard} style={{ opacity: (prediction || videoResult) ? 1 : 0.6 }}>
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
                    {loading ? 'ANALYZING...' : (prediction || videoResult ? 'RESULTS READY' : 'WAITING FOR INPUT')}
                  </div>
                </div>
              </div>
            </div>

            {uploadType === "image" ? (
              <div className={styles.diagnosisBody}>
              {/* Classification */}
              <div className={styles.resultRow}>
                <div className={styles.rowIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <div className={styles.rowContent}>
                  <div className={styles.label}>CLASSIFICATION</div>
                  <h3 className={styles.value}>{prediction ? (prediction.class_name || prediction.class) : '---'}</h3>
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
                    <div className={styles.confidenceValue}>{prediction ? `${(prediction.confidence * 100).toFixed(2)}%` : '--%'}</div>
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
                    {prediction ? prediction.reason : 'Upload an image and run analysis to view detailed pathogen insights.'}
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
                    {prediction ? (
                      <div className={styles.protocolItem}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {prediction.solution}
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
            ) : (
              <div className={styles.diagnosisBody}>
                <div className={styles.label}>VIDEO FRAME OUTPUTS</div>
                {videoResult ? (
                  <>
                    <div className={styles.analysisBox}>
                      Total Frames: {videoResult.total_frames} | Sampled Frames: {videoResult.sampled_frames}
                    </div>
                    <div className={styles.videoResultsList}>
                      {videoResult.predictions.map((item, index) => (
                        <div className={styles.frameCard} key={`${item.frame_number}-${index}`}>
                          <strong>Frame {item.frame_number}</strong>
                          <div>Class: {item.class_name || item.class}</div>
                          <div>Confidence: {(item.confidence * 100).toFixed(2)}%</div>
                          <div>Reason: {item.reason}</div>
                          <div>Solution: {item.solution}</div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className={styles.analysisBox}>Upload a video and run analysis to see frame-wise results.</div>
                )}
              </div>
            )}
          </div>

          {/* Diagnosis Summary Banner */}
          {prediction && uploadType === "image" && (
            <div className={styles.summaryBanner}>
              <div className={styles.summaryHeader}>
                <div className={styles.summaryIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <h3 className={styles.summaryTitle}>Diagnosis Summary</h3>
              </div>
              <p className={styles.summaryText}>
                Your crop is showing indicators of <strong>{prediction.class_name || prediction.class}</strong>. Follow the action protocol to manage plant health.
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
