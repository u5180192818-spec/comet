import { useEffect, useRef } from 'react';

function Background() {
  const canvasRef = useRef(null);        // pointer trail canvas
  const starsCanvasRef = useRef(null);   // stars canvas
  const pointerRef = useRef({
    x: 0.5 * window.innerWidth,
    y: 0.5 * window.innerHeight,
  });
  const trailRef = useRef([]);
  const starsRef = useRef([]);
  const mouseMovedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const starsCanvas = starsCanvasRef.current;
    const sctx = starsCanvas.getContext('2d');

    const params = {
      pointsNumber: 15, // number of points in the trail
      widthFactor: 7,
      spring: 0.08,
      friction: 0.5,
      stars: 500, // number of stars
    };

    // Initialize pointer trail
    trailRef.current = new Array(params.pointsNumber).fill().map(() => ({
      x: pointerRef.current.x,
      y: pointerRef.current.y,
      dx: 0,
      dy: 0,
    }));

    // Initialize stars
    const initStars = () => {
      starsRef.current = new Array(params.stars).fill().map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        dAlpha: Math.random() * 0.02 + 0.005,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
      }));
    };
    initStars();

    const updateMousePosition = (eX, eY) => {
      pointerRef.current.x = eX;
      pointerRef.current.y = eY;
    };

    const handleClick = (e) => updateMousePosition(e.pageX, e.pageY);
    const handleMouseMove = (e) => {
      mouseMovedRef.current = true;
      updateMousePosition(e.pageX, e.pageY);
    };
    const handleTouchMove = (e) => {
      mouseMovedRef.current = true;
      updateMousePosition(e.targetTouches[0].pageX, e.targetTouches[0].pageY);
    };

    const setupCanvas = () => {
      // pointer canvas
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.imageSmoothingEnabled = true;

      // stars canvas
      starsCanvas.width = window.innerWidth;
      starsCanvas.height = window.innerHeight;
      sctx.imageSmoothingEnabled = true;

      initStars();
    };

    const drawStars = () => {
      sctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
      starsRef.current.forEach(star => {
        star.alpha += star.dAlpha;
        if (star.alpha <= 0 || star.alpha >= 1) star.dAlpha *= -1;

        star.x += star.vx;
        star.y += star.vy;

        // wrap edges
        if(star.x < 0) star.x = window.innerWidth;
        if(star.x > window.innerWidth) star.x = 0;
        if(star.y < 0) star.y = window.innerHeight;
        if(star.y > window.innerHeight) star.y = 0;

        sctx.beginPath();
        sctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        sctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        sctx.fill();
      });
    };

    const drawTrail = () => {
      trailRef.current.forEach((p, i) => {
        const prev = i === 0 ? pointerRef.current : trailRef.current[i - 1];
        const spring = i === 0 ? 0.4 * params.spring : params.spring;
        p.dx += (prev.x - p.x) * spring;
        p.dy += (prev.y - p.y) * spring;
        p.dx *= params.friction;
        p.dy *= params.friction;
        p.x += p.dx;
        p.y += p.dy;
      });

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#cd9f12ff');
      gradient.addColorStop(1, 'rgba(255, 162, 0, 0.79)');
     

      ctx.strokeStyle = gradient;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(trailRef.current[0].x, trailRef.current[0].y);

      for (let i = 1; i < trailRef.current.length - 1; i++) {
        const xc = 0.5 * (trailRef.current[i].x + trailRef.current[i + 1].x);
        const yc = 0.5 * (trailRef.current[i].y + trailRef.current[i + 1].y);
        ctx.quadraticCurveTo(trailRef.current[i].x, trailRef.current[i].y, xc, yc);
        ctx.lineWidth = params.widthFactor * (params.pointsNumber - i);
        ctx.stroke();
      }

      ctx.lineTo(
        trailRef.current[trailRef.current.length - 1].x,
        trailRef.current[trailRef.current.length - 1].y
      );
      ctx.stroke();
    };

    const update = () => {
      drawStars();  // draw stars on top
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawTrail();
      requestAnimationFrame(update);
    };

    setupCanvas();
    update();

    window.addEventListener('click', handleClick);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('resize', setupCanvas);

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', setupCanvas);
    };
  }, []);

  return (
   
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(115deg, #000000 0%, #010e2cff 30%, #0a0028ff 60%, #1d0046ff 100%)',
      zIndex: 0,
      pointerEvents: 'none'
    }}>
      {/* Pointer Trail Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Blur Layer */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(120px)',
        zIndex: 2,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0, 0, 0, 0.29)',
      
      }} />

      {/* Stars Canvas on top */}
      <canvas
        ref={starsCanvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      />
    </div>
    
  );
}

export default Background;
