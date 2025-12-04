import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface AuroraProps {
  speed: number;
  blurLevel: number;
}

export const Aurora: React.FC<AuroraProps> = ({ speed, blurLevel }) => {
  // Define the blobs configuration
  // Colors chosen to create the purple-pink-blue gradient requested
  const blobs = useMemo(() => [
    {
      id: 1,
      color: '#A855F7', // Purple-500
      initialX: 20,
      initialY: 20,
      scale: [1, 1.2, 1],
      opacity: 0.8,
      duration: 20,
    },
    {
      id: 2,
      color: '#EC4899', // Pink-500
      initialX: 80,
      initialY: 30,
      scale: [1.2, 1, 1.3],
      opacity: 0.7,
      duration: 25,
    },
    {
      id: 3,
      color: '#3B82F6', // Blue-500
      initialX: 40,
      initialY: 80,
      scale: [0.8, 1.1, 0.9],
      opacity: 0.8,
      duration: 22,
    },
    {
      id: 4,
      color: '#6366F1', // Indigo-500
      initialX: 70,
      initialY: 70,
      scale: [1.1, 0.9, 1.2],
      opacity: 0.6,
      duration: 28,
    },
    {
      id: 5,
      color: '#C026D3', // Fuchsia-600 (Deep Pink)
      initialX: 50,
      initialY: 50,
      scale: [0.9, 1.3, 1],
      opacity: 0.5,
      duration: 18,
    }
  ], []);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#170F29]">
      {/* 
        The SVG container. 
        We use `preserveAspectRatio="none"` to stretch the abstract shapes to fill the screen.
      */}
      <svg
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* 
            The blur filter creates the "diffuse" effect. 
            We bind stdDeviation to the prop for real-time adjustment.
            We use a high filter region to prevent clipping of blurred edges.
          */}
          <filter id="aurora-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blurLevel / 2} />
          </filter>

          {/* 
             Noise filter adds texture, preventing color banding common in smooth gradients.
             This makes it look "Ultra HD" and less like a low-bitrate compressed image.
          */}
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            {/* Lower opacity of noise effectively */}
            <feColorMatrix type="saturate" values="0"/>
          </filter>
        </defs>

        {/* 
           Layer 1: The animated blobs.
           We group them and apply the blur filter to the entire group for better mixing.
        */}
        <g filter="url(#aurora-blur)">
          {blobs.map((blob) => (
            <motion.circle
              key={blob.id}
              cx={`${blob.initialX}%`}
              cy={`${blob.initialY}%`}
              r="25"
              fill={blob.color}
              opacity={blob.opacity}
              animate={{
                // Random wander logic
                cx: [
                  `${blob.initialX}%`, 
                  `${blob.initialX + (Math.random() * 20 - 10)}%`, 
                  `${blob.initialX - (Math.random() * 20 - 10)}%`,
                  `${blob.initialX}%`
                ],
                cy: [
                  `${blob.initialY}%`, 
                  `${blob.initialY - (Math.random() * 20 - 10)}%`, 
                  `${blob.initialY + (Math.random() * 20 - 10)}%`,
                  `${blob.initialY}%`
                ],
                scale: blob.scale,
              }}
              transition={{
                duration: blob.duration / speed,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />
          ))}
        </g>

        {/* 
           Layer 2: Overlay noise for texture.
           We use a rect with the noise filter, then blend it.
           However, SVG blending can be tricky. A simpler approach for texture 
           is often a CSS overlay, but we can do it here in SVG for completeness.
           
           Actually, for the best performance and visual quality for "grain", 
           a CSS overlay on top of the SVG is usually superior because it avoids 
           re-calculating the noise filter on every frame if the SVG re-renders.
           But since the noise is static, we can put it here.
        */}
      </svg>
      
      {/* 
        Grain Overlay:
        Applying noise via CSS on top is much more performant for "film grain" effects.
      */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.07] mix-blend-overlay"
        style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};