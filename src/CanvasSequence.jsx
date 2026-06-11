import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 300;

const currentFrame = index => (
  `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.png`
);

const CanvasSequence = () => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const animationContextRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas dimensions
    // To maintain high quality, we can set width and height to innerWidth/innerHeight
    // and rely on CSS object-fit: cover for responsiveness, or drawImage with calculations.
    // Setting internal resolution
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const images = [];
    const imageSeq = {
      frame: 0
    };

    // Preload BMW Badge for Watermark covering
    const badgeImg = new Image();
    badgeImg.src = "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg";

    // Preload images
    let loadedCount = 0;
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          renderImage(images[0]);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;

    const renderImage = (img) => {
      if (!img || !img.complete) return;
      
      // Calculate scaling. Math.min fits the whole image without cropping.
      // We multiply by 1.3 to "zoom in a bit" beyond the base fit, 
      // striking a perfect balance between visibility and cropping.
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.min(hRatio, vRatio) * 1.05; 
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;  

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );

      // Draw BMW Badge strictly over the bottom-right corner of the video frame to hide the watermark.
      if (badgeImg.complete) {
        // Make the logo smaller as requested
        const badgeSize = 80 * ratio; 
        // Shifted back down and to the right to completely cover the Gemini star
        const paddingX = 90 * ratio; 
        const paddingY = 75 * ratio;
        
        const badgeX = centerShift_x + (img.width * ratio) - badgeSize - paddingX;
        const badgeY = centerShift_y + (img.height * ratio) - badgeSize - paddingY;

        context.save();
        
        // Add a premium dark circular backdrop so it blends naturally into the frame
        context.beginPath();
        context.arc(badgeX + badgeSize / 2, badgeY + badgeSize / 2, badgeSize / 1.8, 0, 2 * Math.PI);
        context.fillStyle = 'rgba(10, 10, 10, 0.9)';
        context.shadowColor = 'rgba(0, 0, 0, 0.95)';
        context.shadowBlur = 25 * ratio;
        context.fill();

        // Draw the BMW logo rotating based on the scroll frame to make it dynamic
        context.save();
        context.translate(badgeX + badgeSize / 2, badgeY + badgeSize / 2);
        context.rotate(imageSeq.frame * 0.1); // Increased rotation speed for a better effect
        context.globalAlpha = 0.85;
        // Decrease brightness so it doesn't stand out too much
        context.filter = 'brightness(0.6)';
        context.drawImage(badgeImg, -badgeSize / 2, -badgeSize / 2, badgeSize, badgeSize);
        context.restore();
        
        context.restore();
      }
    };

    // Main render function called by GSAP
    const render = () => {
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(imageSeq.frame)));
      renderImage(images[frameIndex]);
    };

    // Set up ScrollTrigger GSAP animation
    animationContextRef.current = gsap.context(() => {
      gsap.to(imageSeq, {
        frame: FRAME_COUNT - 0.01, // Map to just under 160 so Math.floor hits 159 exactly at the very end
        ease: "none",
        scrollTrigger: {
          trigger: ".scroll-content", // the invisible scrolling container
          start: "top top",
          end: "bottom bottom",
          scrub: 0.1, // Near-instant scrub so frames don't lag behind the scrollbar
          onUpdate: render // Render on every update
        }
      });
    });

    // Handle Resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationContextRef.current) {
        animationContextRef.current.revert();
      }
    };
  }, []);

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default CanvasSequence;
