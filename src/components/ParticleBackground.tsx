import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  text?: string;
  color: string;
}

interface ParticleBackgroundProps {
  variant?: 'language' | 'auth' | 'otp';
  languages?: string[];
}

export function ParticleBackground({ variant = 'auth', languages }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = variant === 'language' ? 60 : 40;

      for (let i = 0; i < particleCount; i++) {
        const particle: Particle = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: variant === 'language' ? Math.random() * 3 + 2 : Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.3,
          color: variant === 'language' 
            ? `rgba(245, 124, 0, ${Math.random() * 0.6 + 0.2})`
            : variant === 'otp'
            ? `rgba(255, 183, 77, ${Math.random() * 0.6 + 0.2})`
            : `rgba(255, 158, 128, ${Math.random() * 0.6 + 0.2})`
        };

        // Add text to some particles for language variant
        if (variant === 'language' && languages && Math.random() > 0.3) {
          particle.text = languages[Math.floor(Math.random() * languages.length)];
          particle.size = 12;
        }

        particlesRef.current.push(particle);
      }
    };

    initParticles();

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        if (particle.text) {
          // Draw text particle
          ctx.font = `${particle.size}px sans-serif`;
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity;
          ctx.fillText(particle.text, particle.x, particle.y);
        } else {
          // Draw circle particle
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity;
          ctx.fill();
        }

        ctx.globalAlpha = 1;

        // Draw connections for language variant
        if (variant === 'language') {
          particlesRef.current.slice(index + 1).forEach(otherParticle => {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.strokeStyle = `rgba(245, 124, 0, ${0.15 * (1 - distance / 150)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          });
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [variant, languages]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
