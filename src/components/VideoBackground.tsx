import React from 'react';

export const VideoBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-black/50 to-cyan-900/50 dark:from-blue-950/70 dark:via-black/70 dark:to-cyan-950/70" />

      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-30 dark:opacity-20"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-futuristic-devices-34487-large.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1),transparent_50%)]" />

      <div className="absolute inset-0 backdrop-blur-[2px]" />
    </div>
  );
};
