import React from 'react';

export default function VideoSection() {
  return (
    /* Top-most Container */
    <div 
      className="
        /* Mobile: 100dvw width & 25dvh height */
        w-[100dvw] h-[25dvh] 
        /* Desktop: 100dvw width & 100dvh height */
        md:w-[100dvw] md:h-[100dvh] 
        overflow-hidden bg-black
      "
      style={{marginBottom:"2dvh"}}
    >
      <video
        src="https://cdn.shopify.com/videos/c/o/v/c4c2c96680764e29ad6abd8c248d5a7e.mp4"
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}