import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, X, Loader2, SwitchCamera, Sparkles, ImagePlus, Leaf } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { detectDisease } from '../utils/detectDisease';
import { saveScan } from '../utils/storage';
import s from './ScanPage.module.css';

export default function ScanPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const { lang } = useLang();
  const isMr = lang === 'mr';
  const [imageData, setImageData] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string>('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = useCallback(async (facing: 'environment' | 'user' = facingMode) => {
    try {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setIsCameraOpen(true);
    } catch {
      alert('Could not access camera. Please allow camera permission or upload a photo instead.');
    }
  }, [facingMode]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
    setIsCameraOpen(false);
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current, canvas = canvasRef.current;
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) { ctx.drawImage(video, 0, 0); setImageData(canvas.toDataURL('image/jpeg', 0.8)); stopCamera(); }
  }, [stopCamera]);

  const switchCamera = useCallback(() => {
    const newMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(newMode); startCamera(newMode);
  }, [facingMode, startCamera]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImageData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDetect = async () => {
    if (!imageData) return;
    setIsDetecting(true);
    try {
      const result = await detectDisease(imageData, selectedCrop);
      const scanRecord = { id: Date.now().toString(), imageData, disease: result.disease, confidence: result.confidence, timestamp: Date.now() };
      saveScan(scanRecord);
      navigate(`/result/${scanRecord.id}`, { state: scanRecord });
    } catch { alert('Detection failed. Please try again.'); }
    finally { setIsDetecting(false); }
  };

  return (
    <div className={s.page}>
      <div className={s.container}>
        <h2 className={s.title}>{t('scanNow')}</h2>
        <p className={s.subtitle}>Upload or capture a photo of the affected crop leaf</p>

        <div className={s.grid}>
          {/* Left: Image/Camera */}
          <div>
            {isCameraOpen && !imageData && (
              <div className={s.cameraWrap}>
                <video ref={videoRef} autoPlay playsInline muted className={s.cameraVideo} />
                <div className={s.cameraOverlay}>
                  <div className={s.cameraFrame}>
                    <div className={s.cameraCorner} style={{ top: -1, left: -1, borderWidth: '4px 0 0 4px', borderRadius: '8px 0 0 0' }} />
                    <div className={s.cameraCorner} style={{ top: -1, right: -1, borderWidth: '4px 4px 0 0', borderRadius: '0 8px 0 0' }} />
                    <div className={s.cameraCorner} style={{ bottom: -1, left: -1, borderWidth: '0 0 4px 4px', borderRadius: '0 0 0 8px' }} />
                    <div className={s.cameraCorner} style={{ bottom: -1, right: -1, borderWidth: '0 4px 4px 0', borderRadius: '0 0 8px 0' }} />
                  </div>
                </div>
                <p className={s.cameraHint}>Place the leaf inside the frame</p>
                <div className={s.cameraControls}>
                  <button onClick={stopCamera} className={s.cameraCancelBtn}><X size={20} /></button>
                  <button onClick={capturePhoto} className={s.captureBtn} />
                  <button onClick={switchCamera} className={s.switchBtn}><SwitchCamera size={20} /></button>
                </div>
              </div>
            )}

            {imageData && (
              <div className={s.previewWrap}>
                <img src={imageData} alt="Captured" className={s.previewImg} />
                <button onClick={() => setImageData(null)} className={s.previewRemove}><X size={18} /></button>
                <div className={s.previewOverlay}>Image ready for analysis</div>
              </div>
            )}

            {!imageData && !isCameraOpen && (
              <div className={s.uploadArea}>
                <button onClick={() => fileInputRef.current?.click()} className={s.uploadBtn}>
                  <div className={s.uploadIconWrap}><ImagePlus size={36} className={s.uploadIcon} /></div>
                  <div style={{ textAlign: 'center' }}>
                    <span className={s.uploadLabel}>{t('uploadPhoto')}</span>
                    <span className={s.uploadHint}>{t('chooseFromGallery')}</span>
                  </div>
                </button>
                <div className={s.divider}>
                  <div className={s.dividerLine} />
                  <span className={s.dividerText}>{t('or')}</span>
                  <div className={s.dividerLine} />
                </div>
                <button onClick={() => startCamera()} className={s.cameraBtn}>
                  <Camera size={24} />
                  <span className={s.cameraBtnText}>{t('takePhoto')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right: Detect / Loading / Instructions */}
          <div className={s.rightPanel}>
            {imageData && !isDetecting && (
              <>
                {/* Crop Selector */}
                <div className={s.cropSelector}>
                  <p className={s.cropSelectorLabel}>{isMr ? 'तुमचे पीक निवडा' : 'Select your crop'}</p>
                  <div className={s.cropGrid}>
                    {[
                      { key: 'Tomato', emoji: '🍅', label: isMr ? 'टोमॅटो' : 'Tomato' },
                      { key: 'Potato', emoji: '🥔', label: isMr ? 'बटाटा' : 'Potato' },
                      { key: 'Grape', emoji: '🍇', label: isMr ? 'द्राक्ष' : 'Grape' },
                      { key: 'Cotton', emoji: '🌿', label: isMr ? 'कापूस' : 'Cotton' },
                      { key: 'Soybean', emoji: '🫘', label: isMr ? 'सोयाबीन' : 'Soybean' },
                      { key: 'Sugarcane', emoji: '🌾', label: isMr ? 'ऊस' : 'Sugarcane' },
                    ].map((crop) => (
                      <button
                        key={crop.key}
                        className={`${s.cropChip} ${selectedCrop === crop.key ? s.cropChipActive : ''}`}
                        onClick={() => setSelectedCrop(crop.key)}
                      >
                        <span>{crop.emoji}</span>
                        <span>{crop.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={handleDetect} className={s.detectBtn}>
                  <Sparkles size={24} /> {t('scanNow')}
                </button>
              </>
            )}

            {isDetecting && (
              <div className={s.loading}>
                <div className={s.loadingSpinner}><Loader2 size={36} /></div>
                <p className={s.loadingTitle}>{t('detecting')}</p>
                <p className={s.loadingHint}>Please wait...</p>
                <div className={s.loadingBar}><div className={s.loadingBarFill} /></div>
              </div>
            )}

            {!imageData && !isCameraOpen && !isDetecting && (
              <div className={s.instructions}>
                <h3 className={s.instructionsTitle}>{t('howItWorks')}</h3>
                {[
                  { icon: Camera, text: t('step1'), bg: '#dbeafe', color: '#2563eb' },
                  { icon: Sparkles, text: t('step2'), bg: '#f3e8ff', color: '#9333ea' },
                  { icon: Leaf, text: t('step3'), bg: '#dcfce7', color: '#16a34a' },
                ].map((step, i) => (
                  <div key={i} className={s.instructionStep}>
                    <div className={s.instructionIcon} style={{ background: step.bg, color: step.color }}>
                      <step.icon size={18} />
                    </div>
                    <div>
                      <span className={s.instructionNum}>STEP {i + 1}</span>
                      <p className={s.instructionText}>{step.text}</p>
                    </div>
                  </div>
                ))}
                <div className={s.instructionsDivider}>
                  <p className={s.instructionsMeta}>SUPPORTED FORMATS</p>
                  <p className={s.instructionsFormats}>JPG, PNG, WEBP — max 10MB</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileUpload} style={{ display: 'none' }} />
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
