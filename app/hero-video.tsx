"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncPlayback() {
      const video = videoRef.current;
      if (!video) return;

      if (motionPreference.matches) {
        video.pause();
        setPlaying(false);
      } else {
        void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return <>
    <video
      ref={videoRef}
      className="home-hero-video"
      poster="/home-banner-poster.jpg"
      preload="metadata"
      muted
      loop
      playsInline
      width={1440}
      height={716}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/home-banner.mp4" type="video/mp4" />
    </video>
    <div className="home-hero-scrim" aria-hidden="true" />
    <button className="hero-video-toggle" type="button" onClick={togglePlayback} aria-label={playing ? "Pause background video" : "Play background video"}>
      {playing ? "Pause video" : "Play video"}
    </button>
  </>;
}
