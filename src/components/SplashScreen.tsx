import { useEffect, useState, useRef } from "react";

interface LogoParticle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
}

export function SplashScreen() {
  const [isExploding, setIsExploding] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<LogoParticle[]>([]);

  useEffect(() => {
    // Start explosion animation after 1.5 seconds
    const explosionTimer = setTimeout(() => {
      setIsExploding(true);
      createParticles();
    }, 1500);

    return () => clearTimeout(explosionTimer);
  }, []);

  const createParticles = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Center position of logo
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 - 50;

    // Create particles from logo
    const particles: LogoParticle[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const radius = Math.random() * 60;
      
      particles.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        targetX: Math.random() * canvas.width,
        targetY: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        color: Math.random() > 0.5 ? '#F57C00' : '#FFB74D',
        size: Math.random() * 4 + 2,
      });
    }

    particlesRef.current = particles;
    animateParticles(ctx, canvas);
  };

  const animateParticles = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    let frame = 0;
    const maxFrames = 30;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Slow down
        particle.vx *= 0.98;
        particle.vy *= 0.98;

        // Move towards target position
        const dx = particle.targetX - particle.x;
        const dy = particle.targetY - particle.y;
        particle.x += dx * 0.02;
        particle.y += dy * 0.02;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = 1 - (frame / maxFrames) * 0.5;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      frame++;

      if (frame < maxFrames) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Complex Background with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[#F57C00] via-[#FFB74D] to-[#F57C00]"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(245, 124, 0, 0.95) 0%, rgba(255, 183, 77, 0.85) 50%, rgba(245, 124, 0, 0.95) 100%)`
        }}
      />
      
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="health-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="white" />
              <circle cx="75" cy="75" r="2" fill="white" />
              <path d="M50 30 L50 45 M42.5 37.5 L57.5 37.5" stroke="white" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#health-pattern)" />
        </svg>
      </div>

      {/* Particle explosion canvas */}
      {isExploding && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-20 pointer-events-none"
        />
      )}
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        {/* Ministry Logo */}
        <div className="absolute top-8 right-8">
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xs">SIH 2025</p>
          </div>
        </div>
        
        {/* App Logo */}
        <div 
          className={`flex flex-col items-center gap-8 transition-all duration-500 ${
            isExploding ? 'opacity-0 scale-150' : 'opacity-100 scale-100'
          }`}
        >
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="#F57C00" />
              <path d="M60 30 L60 60 M40 50 L80 50" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <circle cx="60" cy="75" r="8" fill="white" />
            </svg>
          </div>
          
          <div className="text-center">
            <h1 className="text-white text-4xl mb-2">SwasthSeva</h1>
            <p className="text-white/90 text-lg">स्वास्थ्य सेवा</p>
            <p className="text-white/80 mt-2">Offline-First Healthcare</p>
          </div>
        </div>
        
        {/* Loading Animation */}
        <div className={`mt-16 transition-opacity duration-500 ${isExploding ? 'opacity-0' : 'opacity-100'}`}>
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
