import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

export interface ConfettiRef {
  addConfetti: () => void;
}

const ConfettiCanvas = forwardRef<ConfettiRef>((_props, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<any[]>([]);
  const animationFrameIdRef = useRef<number | null>(null);
  const colors = ['#B0CFE8', '#A80033', '#FAB800', '#14542B'];

  const addConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles = particlesRef.current;
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * (width + 60) - 30,
        y: Math.random() * -40 - 15,
        r: Math.random() * 5 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.06 + 0.02,
        tiltAngle: Math.random() * Math.PI,
        speed: Math.random() * 4 + 4,
        vx: Math.random() * 4 - 2,
      });
    }

    if (!animationFrameIdRef.current) {
      loop();
    }
  };

  useImperativeHandle(ref, () => ({
    addConfetti,
  }));

  const loop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);

    const particles = particlesRef.current;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += p.speed;
      p.x += p.vx;
      p.tilt = Math.sin(p.tiltAngle) * 12;

      if (p.y > height + 20 || p.x < -20 || p.x > width + 20) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt, p.y);
      ctx.lineTo(p.x + p.tilt + p.r, p.y + p.tilt + p.r);
      ctx.stroke();
    }

    if (particles.length > 0) {
      animationFrameIdRef.current = requestAnimationFrame(loop);
    } else {
      animationFrameIdRef.current = null;
      ctx.clearRect(0, 0, width, height);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="confetti-canvas"
      className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-50"
    />
  );
});

ConfettiCanvas.displayName = 'ConfettiCanvas';

export default ConfettiCanvas;
