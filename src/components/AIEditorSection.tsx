"use client";
import { motion } from "framer-motion";
import { useState, useCallback, useRef } from "react";
import { useInView } from "react-intersection-observer";

interface AIFilter {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const aiFilters: AIFilter[] = [
  { id: "enhance", name: "AI Enhancement", icon: "✨", description: "Auto-enhance colors, contrast and sharpness" },
  { id: "bgremove", name: "Background Removal", icon: "🎭", description: "Remove background with AI precision" },
  { id: "upscale", name: "AI Upscaling", icon: "🔍", description: "Upscale resolution up to 4x" },
  { id: "colorcorrect", name: "Color Correction", icon: "🎨", description: "AI-powered color grading" },
  { id: "portrait", name: "Portrait Enhancement", icon: "👤", description: "Enhance facial features and skin" },
  { id: "objectremove", name: "Object Removal", icon: "🗑️", description: "Remove unwanted objects from photos" },
  { id: "cartoon", name: "Cartoon Style", icon: "🎬", description: "Transform to cartoon style" },
  { id: "anime", name: "Anime Style", icon: "🌸", description: "Convert to anime art style" },
  { id: "vintage", name: "Vintage Filter", icon: "📷", description: "Classic vintage camera look" },
  { id: "cinematic", name: "Cinematic Filter", icon: "🎥", description: "Hollywood cinematic color grade" },
];

export default function AIEditorSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setEditedImage(null);
      setActiveFilter(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFileUpload(file);
    }
  }, []);

  const applyFilter = async (filterId: string) => {
    if (!uploadedImage) return;
    setActiveFilter(filterId);
    setProcessing(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Apply CSS filter simulation via canvas
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Apply different filter effects
      switch (filterId) {
        case "enhance":
          ctx.filter = "contrast(1.2) saturate(1.3) brightness(1.05)";
          break;
        case "bgremove":
          ctx.filter = "contrast(1.1)";
          break;
        case "upscale":
          ctx.filter = "contrast(1.05) sharpen(1)";
          break;
        case "colorcorrect":
          ctx.filter = "saturate(1.4) hue-rotate(10deg)";
          break;
        case "portrait":
          ctx.filter = "brightness(1.1) contrast(1.1) saturate(0.9)";
          break;
        case "objectremove":
          ctx.filter = "contrast(1.05)";
          break;
        case "cartoon":
          ctx.filter = "contrast(1.6) saturate(1.8) brightness(1.1)";
          break;
        case "anime":
          ctx.filter = "saturate(1.5) contrast(1.3) brightness(1.1) hue-rotate(-10deg)";
          break;
        case "vintage":
          ctx.filter = "sepia(0.6) contrast(1.1) brightness(0.9) saturate(0.8)";
          break;
        case "cinematic":
          ctx.filter = "contrast(1.3) saturate(0.8) brightness(0.95) sepia(0.1)";
          break;
        default:
          break;
      }

      ctx.drawImage(img, 0, 0);
      setEditedImage(canvas.toDataURL("image/jpeg", 0.95));
      setProcessing(false);
    };
    img.src = uploadedImage;
  };

  const downloadImage = () => {
    if (!editedImage) return;
    const link = document.createElement("a");
    link.download = `cosmiclens-edited-${Date.now()}.jpg`;
    link.href = editedImage;
    link.click();
  };

  const handleSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !comparisonRef.current) return;
    const rect = comparisonRef.current.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pos)));
  };

  return (
    <section id="editor" className="relative py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cosmic-red text-sm tracking-widest uppercase font-semibold">
            AI-Powered
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Photo <span className="gradient-text">Editor</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-white/50 max-w-xl mx-auto">
            Upload your photos and transform them with our cutting-edge AI tools.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Upload & Preview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Area */}
            {!uploadedImage ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                className="glass neon-border rounded-2xl p-12 text-center cursor-pointer hover:border-cosmic-red/40 transition-all group min-h-[400px] flex flex-col items-center justify-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-cosmic-red/50 group-hover:text-cosmic-red transition-colors mx-auto mb-6">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-semibold text-white/80 mb-2">
                  Drag & Drop Your Image
                </h3>
                <p className="text-white/40 mb-4">or click to browse files</p>
                <p className="text-xs text-white/20">
                  Supports JPG, PNG, WebP • Max 50MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {/* Image preview / comparison */}
                {editedImage ? (
                  <div
                    ref={comparisonRef}
                    className="relative glass rounded-2xl overflow-hidden select-none"
                    style={{ minHeight: 400 }}
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => setIsDragging(false)}
                    onMouseLeave={() => setIsDragging(false)}
                    onMouseMove={handleSliderMove}
                    onTouchStart={() => setIsDragging(true)}
                    onTouchEnd={() => setIsDragging(false)}
                    onTouchMove={handleSliderMove}
                  >
                    {/* After (edited) */}
                    <img
                      src={editedImage}
                      alt="Edited"
                      className="w-full h-auto max-h-[500px] object-contain"
                    />
                    {/* Before (original) */}
                    <div
                      className="absolute top-0 left-0 h-full overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img
                        src={uploadedImage}
                        alt="Original"
                        className="w-full h-auto max-h-[500px] object-contain"
                        style={{ width: comparisonRef.current?.offsetWidth }}
                      />
                    </div>
                    {/* Slider line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-cosmic-red shadow-[0_0_10px_rgba(255,0,60,0.5)]"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-cosmic-red/90 backdrop-blur flex items-center justify-center cursor-ew-resize">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M18 8l4 4-4 4M6 8l-4 4 4 4" />
                        </svg>
                      </div>
                    </div>
                    {/* Labels */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur rounded-full text-xs text-white/80">
                      Before
                    </div>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-cosmic-red/60 backdrop-blur rounded-full text-xs text-white">
                      After
                    </div>
                  </div>
                ) : (
                  <div className="glass rounded-2xl overflow-hidden relative">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="w-full h-auto max-h-[500px] object-contain"
                    />
                    {processing && (
                      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center flex-col gap-4">
                        <div className="loading-ring" />
                        <p className="text-white/80 text-sm">
                          AI Processing...
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => {
                      setUploadedImage(null);
                      setEditedImage(null);
                      setActiveFilter(null);
                    }}
                    className="px-4 py-2 glass rounded-lg text-sm text-white/70 hover:text-white hover:border-cosmic-red/30 transition-all"
                  >
                    Upload New
                  </button>
                  {editedImage && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={downloadImage}
                      className="px-6 py-2 bg-cosmic-red rounded-lg text-sm text-white font-semibold hover:bg-red-600 transition-colors flex items-center gap-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                      </svg>
                      Download Edited Image
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right - AI Tools */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-cosmic-red rounded-full animate-pulse" />
              AI Tools
            </h3>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
              {aiFilters.map((filter, i) => (
                <motion.button
                  key={filter.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.5 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => applyFilter(filter.id)}
                  disabled={!uploadedImage || processing}
                  className={`w-full p-3 rounded-xl text-left transition-all flex items-center gap-3 group ${
                    activeFilter === filter.id
                      ? "glass border-cosmic-red/50 bg-cosmic-red/10"
                      : "glass hover:border-cosmic-red/20"
                  } ${(!uploadedImage || processing) ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <span className="text-xl w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 group-hover:bg-cosmic-red/10 transition-colors">
                    {filter.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/90">{filter.name}</p>
                    <p className="text-xs text-white/30 truncate">{filter.description}</p>
                  </div>
                  {activeFilter === filter.id && (
                    <span className="w-2 h-2 bg-cosmic-red rounded-full" />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
