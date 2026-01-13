
import React, { useState, useRef, useEffect } from 'react';
import { ToolType, ConversionState, ImageOptions, ImageFormat, DocFormat } from '../types';
import { processImage, processDocument, extractAudioFromVideo, formatSize } from '../utils/fileUtils';
import AdSensePlaceholder from './AdSensePlaceholder';

interface Props {
  activeTool: ToolType;
}

const ConverterZone: React.FC<Props> = ({ activeTool }) => {
  const [state, setState] = useState<ConversionState>({
    file: null,
    isProcessing: false,
    isCompleted: false,
    resultUrl: null,
    error: null,
  });

  const [imageOpts, setImageOpts] = useState<ImageOptions>({
    format: 'jpg',
    width: 0,
    height: 0,
    maintainAspectRatio: true,
  });

  const [docFormat, setDocFormat] = useState<DocFormat>('pdf');
  const [availableDocFormats, setAvailableDocFormats] = useState<DocFormat[]>(['pdf']);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [aspectRatio, setAspectRatio] = useState<number>(1);

  // Reset state when tool changes
  useEffect(() => {
    setState({
      file: null,
      isProcessing: false,
      isCompleted: false,
      resultUrl: null,
      error: null,
    });
    stopCamera();
  }, [activeTool]);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      setState(prev => ({ ...prev, error: "Could not access camera. Please check permissions." }));
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `captured-image-${Date.now()}.jpg`, { type: 'image/jpeg' });
            handleFileSelection(file);
            stopCamera();
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  const handleFileSelection = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (activeTool === ToolType.IMAGE && (file.type.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext))) {
      const img = new Image();
      img.onload = () => {
        setAspectRatio(img.width / img.height);
        setImageOpts(prev => ({
          ...prev,
          width: img.width,
          height: img.height
        }));
        setState(prev => ({ ...prev, file, error: null }));
      };
      img.onerror = () => {
        setState(prev => ({ ...prev, file: null, error: "Failed to load image. File may be corrupted." }));
      };
      img.src = URL.createObjectURL(file);
    } else if (activeTool === ToolType.MEDIA && (file.type.startsWith('video/') || ['mp4', 'avi', 'mov', 'webm'].includes(ext))) {
      setState(prev => ({ ...prev, file, error: null }));
    } else if (activeTool === ToolType.DOCUMENT) {
      // Logic to determine output formats based on input
      let targets: DocFormat[] = [];
      
      if (ext === 'pdf') {
        targets = ['docx', 'pptx', 'jpg', 'png'];
      } else if (ext === 'doc' || ext === 'docx') {
        targets = ['pdf', 'txt'];
      } else if (ext === 'ppt' || ext === 'pptx') {
        targets = ['pdf'];
      } else if (ext === 'xls' || ext === 'xlsx') {
        targets = ['csv'];
      } else if (ext === 'csv') {
        targets = ['xlsx'];
      } else if (ext === 'txt') {
        targets = ['docx'];
      }

      if (targets.length > 0) {
        setAvailableDocFormats(targets);
        setDocFormat(targets[0]);
        setState(prev => ({ ...prev, file, error: null }));
      } else {
        setState(prev => ({ ...prev, file: null, error: `Format .${ext} is not supported for document conversion.` }));
      }
    } else {
      setState(prev => ({ ...prev, file: null, error: `Invalid file type for ${activeTool.toLowerCase()} conversion.` }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelection(file);
      // Clear value to allow re-uploading the same file
      e.target.value = '';
    }
  };

  const startConversion = async () => {
    if (!state.file) return;
    
    setState(prev => ({ ...prev, isProcessing: true, error: null }));

    try {
      let resultBlob: Blob;

      if (activeTool === ToolType.IMAGE) {
        resultBlob = await processImage(state.file, imageOpts);
      } else if (activeTool === ToolType.MEDIA) {
        resultBlob = await extractAudioFromVideo(state.file);
      } else {
        resultBlob = await processDocument(state.file, docFormat);
      }

      const url = URL.createObjectURL(resultBlob);
      setState(prev => ({ ...prev, isProcessing: false, isCompleted: true, resultUrl: url }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isProcessing: false, error: err.message || 'Conversion failed. Please try again.' }));
    }
  };

  const handleWidthChange = (w: number) => {
    setImageOpts(prev => ({
      ...prev,
      width: w,
      height: prev.maintainAspectRatio ? Math.round(w / aspectRatio) : prev.height
    }));
  };

  const handleHeightChange = (h: number) => {
    setImageOpts(prev => ({
      ...prev,
      height: h,
      width: prev.maintainAspectRatio ? Math.round(h * aspectRatio) : prev.width
    }));
  };

  const reset = () => {
    setState({ file: null, isProcessing: false, isCompleted: false, resultUrl: null, error: null });
    if (fileInputRef.current) fileInputRef.current.value = '';
    stopCamera();
  };

  const getAcceptAttribute = () => {
    switch(activeTool) {
      case ToolType.IMAGE: return "image/*";
      case ToolType.MEDIA: return "video/*";
      case ToolType.DOCUMENT: return ".doc,.docx,.pdf,.ppt,.pptx,.xls,.xlsx,.txt,.csv";
      default: return "*/*";
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8">
      {state.isProcessing && (activeTool === ToolType.MEDIA || activeTool === ToolType.DOCUMENT) && (
        <AdSensePlaceholder type="interstitial" />
      )}

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          {!state.file ? (
            <div className="space-y-4">
              {isCameraActive ? (
                <div className="relative bg-black rounded-2xl overflow-hidden aspect-video">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-4 z-20">
                    <button 
                      onClick={capturePhoto}
                      className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-colors flex items-center"
                    >
                      <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Take Picture
                    </button>
                    <button 
                      onClick={stopCamera}
                      className="bg-slate-800/80 text-white px-6 py-3 rounded-full font-bold backdrop-blur shadow-lg hover:bg-slate-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                  <canvas ref={canvasRef} className="hidden" />
                </div>
              ) : (
                <div 
                  className="group relative border-4 border-dashed border-blue-50 rounded-2xl h-80 flex flex-col items-center justify-center transition-all hover:bg-blue-50/50 hover:border-blue-200 overflow-hidden"
                >
                  {/* Invisible click trigger spanning the whole area */}
                  <div 
                    onClick={() => fileInputRef.current?.click()} 
                    className="absolute inset-0 cursor-pointer z-10"
                  ></div>
                  
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    onChange={handleFileChange}
                    accept={getAcceptAttribute()}
                  />
                  
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Drag & Drop file to convert</h4>
                  <p className="text-slate-500 mb-6 text-center px-4">
                    {activeTool === ToolType.DOCUMENT 
                      ? "PDF, Word, Excel, PPT, TXT, CSV" 
                      : activeTool === ToolType.IMAGE 
                        ? "JPG, PNG, WebP, GIF" 
                        : "MP4, AVI, MOV"}
                  </p>
                  
                  {activeTool === ToolType.IMAGE && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); startCamera(); }}
                      className="relative z-20 flex items-center space-x-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-slate-600 hover:text-blue-600 hover:border-blue-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-semibold text-sm">Capture from Camera</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col">
              <div className="bg-slate-50 rounded-2xl p-6 flex items-center mb-6">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold text-slate-800 truncate">{state.file.name}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">{formatSize(state.file.size)}</p>
                </div>
                {!state.isCompleted && !state.isProcessing && (
                  <button onClick={reset} className="text-slate-400 hover:text-red-500 p-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
                )}
              </div>

              {activeTool === ToolType.IMAGE && !state.isCompleted && !state.isProcessing && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Width (px)</label>
                      <input 
                        type="number" 
                        value={imageOpts.width} 
                        onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Height (px)</label>
                      <input 
                        type="number" 
                        value={imageOpts.height} 
                        onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="ratio" 
                      checked={imageOpts.maintainAspectRatio} 
                      onChange={(e) => setImageOpts(p => ({...p, maintainAspectRatio: e.target.checked}))}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <label htmlFor="ratio" className="ml-2 text-sm text-slate-600 font-medium select-none">Maintain aspect ratio</label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Target Format</label>
                    <div className="flex flex-wrap gap-2">
                      {['jpg', 'png', 'webp', 'gif', 'pdf'].map((fmt) => (
                        <button
                          key={fmt}
                          onClick={() => setImageOpts(p => ({...p, format: fmt as ImageFormat}))}
                          className={`px-4 py-2 rounded-lg text-sm font-bold uppercase transition-all ${
                            imageOpts.format === fmt 
                              ? "bg-blue-600 text-white shadow-md" 
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTool === ToolType.MEDIA && !state.isCompleted && !state.isProcessing && (
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <p className="text-sm text-blue-700 font-medium">Extracting audio track from video file. Output will be saved as high-quality lossless WAV.</p>
                </div>
              )}

              {activeTool === ToolType.DOCUMENT && !state.isCompleted && !state.isProcessing && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-xs text-blue-700 font-bold uppercase tracking-tight mb-1">Recommended for this file:</p>
                    <p className="text-sm text-blue-600">Select your preferred output format below.</p>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Target Format</label>
                    <div className="flex flex-wrap gap-2">
                      {availableDocFormats.map((fmt) => (
                        <button
                          key={fmt}
                          onClick={() => setDocFormat(fmt)}
                          className={`px-6 py-2 rounded-lg text-sm font-bold uppercase transition-all ${
                            docFormat === fmt 
                              ? "bg-blue-600 text-white shadow-md" 
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {state.isCompleted && state.resultUrl && (
                <div className="animate-in zoom-in-95 duration-300">
                  <div className="p-8 bg-green-50 border border-green-100 rounded-3xl text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-200">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Ready for Download!</h3>
                    <p className="text-slate-500 mb-6">Your file has been processed successfully.</p>
                    
                    <AdSensePlaceholder type="post-conversion" />

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                      <a 
                        href={state.resultUrl} 
                        download={`fileconvert-result.${activeTool === ToolType.IMAGE ? imageOpts.format : activeTool === ToolType.MEDIA ? 'wav' : docFormat}`}
                        className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 inline-flex items-center justify-center"
                      >
                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download Now
                      </a>
                      <button 
                        onClick={reset}
                        className="bg-slate-100 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all"
                      >
                        Convert Another
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {state.error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium">
                  {state.error}
                </div>
              )}

              {!state.isCompleted && !state.isProcessing && (
                <button 
                  onClick={startConversion}
                  className="w-full mt-8 bg-blue-600 text-white py-5 rounded-2xl font-extrabold text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center"
                >
                  Convert Now
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              )}

              {state.isProcessing && (
                <div className="mt-8 flex flex-col items-center">
                   <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                   <p className="font-bold text-slate-800">Processing Your File...</p>
                   <p className="text-sm text-slate-500">
                     {activeTool === ToolType.MEDIA ? "Decoding audio track and generating high-quality output..." : "Fast browser-side processing"}
                   </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConverterZone;
