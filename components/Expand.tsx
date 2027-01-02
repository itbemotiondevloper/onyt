'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSiteContent } from '@/hooks/useSiteContent';

export default function Expand() {
  const { data } = useSiteContent('home');
  const ex = data.expand;
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreenModal, setIsFullscreenModal] = useState(false);

  useEffect(() => {
    if (!isFullscreenModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreenModal]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const openModal = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
    setIsFullscreenModal(true);
    setTimeout(() => {
      if (modalContainerRef.current?.requestFullscreen) {
        modalContainerRef.current.requestFullscreen().catch(() => {});
      }
      if (modalVideoRef.current) {
        modalVideoRef.current.muted = false;
        modalVideoRef.current.play().catch(() => {});
      }
    }, 60);
  };

  const closeModal = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsFullscreenModal(false);
  };

  return (
    <>
      <div className="xp">
        <div className="xw cursor-pointer" id="xw" onClick={openModal}>
          <video
            ref={videoRef}
            src={ex.videoSrc}
            poster="/logomotion-poster.jpg"
            preload="auto"
            muted={isMuted}
            loop
            autoPlay
            playsInline
          />

          {/* Top-right Sound & Expand Controls */}
          <div className="absolute top-5 right-5 z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-[10.5px] uppercase tracking-widest hover:border-[#FF4D00] transition-colors cursor-pointer"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isMuted ? 'bg-white/40' : 'bg-[#FF4D00] animate-pulse'
                }`}
              />
              <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openModal();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-[10.5px] uppercase tracking-widest hover:border-[#FF4D00] transition-colors cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
              <span>Expand ↗</span>
            </button>
          </div>

          <div className="cp2">
            <h3>{ex.headline}</h3>
            <p>{ex.subtext}</p>
          </div>
        </div>
      </div>

      {/* True Fullscreen Video Modal (With Sound) */}
      {isFullscreenModal && (
        <div
          ref={modalContainerRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9999] w-screen h-screen bg-black flex items-center justify-center"
        >
          <button
            type="button"
            onClick={closeModal}
            className="fixed top-6 right-6 z-[10000] px-5 py-2.5 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white font-mono text-xs uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors cursor-pointer"
          >
            CLOSE [ESC]
          </button>

          <video
            ref={modalVideoRef}
            src={ex.videoSrc}
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </>
  );
}
