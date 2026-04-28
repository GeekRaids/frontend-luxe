"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Camera, Download, RefreshCw, Crown, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function VIPCardGenerator() {
  const [stream, setStream] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access denied or unavailable", err);
      // Fallback alert for the prototype
      alert("Camera access denied. For this demo, we'll generate a card without a photo or you can mock it.");
      generateMockPhoto();
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvasRef.current.toDataURL("image/png");
      setPhoto(dataUrl);
      stopCamera();
      // Wait for layout update then flip to reveal
      setTimeout(() => setFlipped(true), 500);
    }
  };

  const generateMockPhoto = () => {
    setPhoto("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop");
    setFlipped(true);
  };

  const reset = () => {
    setPhoto(null);
    setFlipped(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-12 flex flex-col items-center">
      
      {/* 3D Container for Flip Animation */}
      <div className="relative w-[340px] h-[540px] perspective-1000">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
          className="w-full h-full relative preserve-3d"
        >
          {/* Front of Card (Capture Interface) */}
          <div className="absolute w-full h-full backface-hidden bg-card border border-card-border rounded-[2rem] p-6 shadow-2xl flex flex-col items-center justify-center gap-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-foreground">
              <Camera className="text-accent w-6 h-6" /> Identify Yourself
            </h2>
            <p className="text-muted text-center text-sm font-medium">
              We require a visual biometric to issue your exclusive VIP pass.
            </p>
            
            <div className="w-48 h-48 rounded-full overflow-hidden bg-secondary border-4 border-card-border relative shadow-inner flex items-center justify-center">
              {!stream ? (
                <Fingerprint className="text-muted w-16 h-16 opacity-30" />
              ) : (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
              )}
            </div>
            
            {!stream ? (
              <Button onClick={startCamera} className="w-full" variant="primary">
                Enable Camera
              </Button>
            ) : (
              <Button onClick={capturePhoto} className="w-full" variant="accent">
                Capture Scan
              </Button>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Back of Card (The Generated Fan Card) */}
          <div className="absolute w-full h-full backface-hidden bg-gradient-to-b from-card via-secondary to-card border border-accent/40 rounded-[2rem] p-6 shadow-xl dark:shadow-[0_0_40px_rgba(212,175,55,0.2)] flex flex-col items-center rotate-y-180">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none rounded-[2rem]" />
            
            <div className="flex justify-between w-full items-start mb-8 relative z-10">
               <Crown className="w-8 h-8 text-accent drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
               <div className="text-right">
                 <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Access Level</p>
                 <p className="font-bold text-accent tracking-widest uppercase">Platinum Member</p>
               </div>
            </div>

            <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-accent mb-6 relative z-10 shadow-lg">
              {photo && <img src={photo} alt="Member" className="w-full h-full object-cover transform scale-x-[-1]" />}
            </div>

            <div className="w-full text-center relative z-10 space-y-1">
              <h3 className="text-2xl font-bold tracking-tight text-foreground uppercase">John Doe</h3>
              <p className="text-sm tracking-widest text-muted uppercase font-bold">ID: LUX-8994-02X</p>
            </div>

            <div className="mt-auto w-full pt-4 border-t border-card-border flex items-center justify-between relative z-10 opacity-70">
              <span className="text-xs uppercase tracking-widest text-muted font-bold">Issued: 2026</span>
              <Fingerprint className="w-6 h-6 text-accent" />
            </div>
          </div>
        </motion.div>
      </div>

      {flipped && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex gap-4"
        >
          <Button onClick={reset} variant="ghost" className="gap-2">
             <RefreshCw className="w-4 h-4" /> Recapture
          </Button>
          <Button variant="accent" className="gap-2 shadow-[0_0_20px_rgba(212,175,55,0.5)]">
             <Download className="w-4 h-4" /> Download Pass
          </Button>
        </motion.div>
      )}

      {/* Global CSS required for 3D flip */}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}} />
    </div>
  );
}
