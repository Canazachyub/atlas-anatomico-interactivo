import { useState, useRef, useCallback, useEffect } from 'react';

const MAX_SCALE = 5;
const MIN_SCALE = 1;

interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

function clampOffset(scale: number, x: number, y: number): ZoomState {
  const limit = (scale - 1) * 300;
  return {
    scale,
    x: Math.max(-limit, Math.min(limit, x)),
    y: Math.max(-limit, Math.min(limit, y)),
  };
}

export function useZoom() {
  const [zoom, setZoom] = useState<ZoomState>({ scale: 1, x: 0, y: 0 });
  const viewerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const reset = useCallback(() => setZoom({ scale: 1, x: 0, y: 0 }), []);

  const zoomIn = useCallback(() => {
    setZoom(prev => clampOffset(Math.min(prev.scale * 1.2, MAX_SCALE), prev.x, prev.y));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom(prev => {
      const next = Math.max(prev.scale / 1.2, MIN_SCALE);
      return next === MIN_SCALE ? { scale: 1, x: 0, y: 0 } : clampOffset(next, prev.x, prev.y);
    });
  }, []);

  const move = useCallback((dx: number, dy: number) => {
    setZoom(prev => {
      if (prev.scale <= 1) return prev;
      return clampOffset(prev.scale, prev.x + dx, prev.y + dy);
    });
  }, []);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    setZoom(prev => {
      if (prev.scale > 1) {
        dragging.current = true;
        lastPos.current = { x: e.clientX, y: e.clientY };
        el.style.cursor = 'grabbing';
      }
      return prev;
    });
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setZoom(prev => clampOffset(prev.scale, prev.x + dx / prev.scale, prev.y + dy / prev.scale));
  }, []);

  const onMouseUp = useCallback((e: React.MouseEvent) => {
    dragging.current = false;
    (e.currentTarget as HTMLElement).style.cursor = 'crosshair';
  }, []);

  const onMouseLeave = useCallback((e: React.MouseEvent) => {
    if (dragging.current) {
      dragging.current = false;
      (e.currentTarget as HTMLElement).style.cursor = 'crosshair';
    }
  }, []);

  // Wheel event: passive:false para prevenir el scroll de página
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const rect = viewer.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - rect.width / 2;
      const mouseY = e.clientY - rect.top - rect.height / 2;

      setZoom(prev => {
        const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
        const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * factor));
        if (newScale === MIN_SCALE) return { scale: 1, x: 0, y: 0 };
        const newX = prev.x - mouseX * (1 - prev.scale / newScale);
        const newY = prev.y - mouseY * (1 - prev.scale / newScale);
        return clampOffset(newScale, newX, newY);
      });
    };

    viewer.addEventListener('wheel', handler, { passive: false });
    return () => viewer.removeEventListener('wheel', handler);
  }, []);

  // Gestos táctiles básicos (pinch zoom)
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    let lastTouchDist = 0;

    const getTouchDist = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) lastTouchDist = getTouchDist(e.touches);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const dist = getTouchDist(e.touches);
        const factor = dist / lastTouchDist;
        lastTouchDist = dist;
        setZoom(prev => {
          const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * factor));
          return newScale === MIN_SCALE ? { scale: 1, x: 0, y: 0 } : clampOffset(newScale, prev.x, prev.y);
        });
      }
    };

    viewer.addEventListener('touchstart', onTouchStart, { passive: true });
    viewer.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      viewer.removeEventListener('touchstart', onTouchStart);
      viewer.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return { zoom, viewerRef, imgRef, reset, zoomIn, zoomOut, move, onMouseDown, onMouseMove, onMouseUp, onMouseLeave };
}
