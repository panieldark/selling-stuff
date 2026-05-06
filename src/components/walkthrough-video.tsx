"use client";

import { useEffect, useRef, useState } from "react";

type WalkthroughVideoProps = {
  src: string;
  title: string;
};

export function WalkthroughVideo({ src, title }: WalkthroughVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    const syncState = () => {
      setIsPlaying(!video.paused && !video.ended);
    };

    syncState();

    video.addEventListener("play", syncState);
    video.addEventListener("pause", syncState);
    video.addEventListener("ended", syncState);

    return () => {
      video.removeEventListener("play", syncState);
      video.removeEventListener("pause", syncState);
      video.removeEventListener("ended", syncState);
    };
  }, []);

  return (
    <div className="space-y-2">
      <div className="relative">
        <video
          ref={videoRef}
          controls
          preload="metadata"
          playsInline
          className="block w-full rounded-sm bg-zinc-100"
        >
          <source src={src} type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/65 px-2 py-1 text-[11px] font-medium tracking-[0.18em] text-white uppercase">
          {isPlaying ? "Pause" : "Play"}
        </div>
      </div>

      <p className="text-[12px] text-zinc-500">{title}</p>
    </div>
  );
}
