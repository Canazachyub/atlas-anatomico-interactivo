import { useEffect, useState, useCallback } from 'react';
import {
  ZoomIn, ZoomOut, RotateCcw, Maximize, Minimize,
  ImageOff, ScanSearch,
} from 'lucide-react';
import { useZoom } from '../hooks/useZoom';

interface Props {
  imageUrl: string;
  structureLabel?: string;
}

export function ImageViewer({ imageUrl, structureLabel }: Props) {
  const {
    zoom, viewerRef, imgRef, reset,
    zoomIn, zoomOut, move,
    onMouseDown, onMouseMove, onMouseUp, onMouseLeave,
  } = useZoom();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imgError, setImgError]         = useState(false);
  const [imgLoaded, setImgLoaded]       = useState(false);

  useEffect(() => {
    reset();
    setImgError(false);
    setImgLoaded(false);
  }, [imageUrl, reset]);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = viewerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => undefined);
    else document.exitFullscreen?.().catch(() => undefined);
  }, [viewerRef]);

  const handleDoubleClick = useCallback(() => {
    if (zoom.scale <= 1) { zoomIn(); zoomIn(); zoomIn(); }
    else reset();
  }, [zoom.scale, zoomIn, reset]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      switch (e.key) {
        case '+': case '=': e.preventDefault(); zoomIn(); break;
        case '-':           e.preventDefault(); zoomOut(); break;
        case '0':           e.preventDefault(); reset(); break;
        case 'f': case 'F': e.preventDefault(); toggleFullscreen(); break;
        case 'Escape':      if (isFullscreen) document.exitFullscreen?.(); break;
        case 'ArrowLeft':   if (zoom.scale > 1) { e.preventDefault(); move(-50, 0); } break;
        case 'ArrowRight':  if (zoom.scale > 1) { e.preventDefault(); move(50, 0); } break;
        case 'ArrowUp':     if (zoom.scale > 1) { e.preventDefault(); move(0, -50); } break;
        case 'ArrowDown':   if (zoom.scale > 1) { e.preventDefault(); move(0, 50); } break;
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [zoom.scale, zoomIn, zoomOut, reset, move, toggleFullscreen, isFullscreen]);

  const zoomPct   = Math.round(zoom.scale * 100);
  const transform = `translate(calc(-50% + ${zoom.x}px), calc(-50% + ${zoom.y}px)) scale(${zoom.scale})`;
  const isDraggable = zoom.scale > 1;

  return (
    <div className="relative h-full w-full min-h-[320px]">

      {/* ─── Área del visor ─────────────────────────────────────── */}
      <div
        ref={viewerRef}
        className="absolute inset-0 overflow-hidden rounded-2xl m-1.5 checkerboard"
        style={{ cursor: isDraggable ? 'grab' : 'default' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onDoubleClick={handleDoubleClick}
        title="Doble clic para zoom · Scroll para zoom · Arrastra para mover"
      >

        {/* Imagen */}
        {imageUrl && !imgError ? (
          <>
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-9 h-9 border-2 border-blue-400/60 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <img
              key={imageUrl}
              ref={imgRef}
              src={imageUrl}
              alt={structureLabel ?? 'Imagen anatómica'}
              className={`
                absolute left-1/2 top-1/2 max-w-full max-h-full
                select-none pointer-events-none
                transition-opacity duration-300
                ${imgLoaded ? 'opacity-100' : 'opacity-0'}
              `}
              style={{ transform }}
              draggable={false}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-500">
            {imgError
              ? <><ImageOff size={36} className="opacity-40" /><p className="text-sm">No se pudo cargar la imagen</p></>
              : <><ScanSearch size={36} className="opacity-25" /><p className="text-sm opacity-50">Selecciona una estructura</p></>
            }
          </div>
        )}

        {/* Etiqueta de estructura — arriba centro */}
        {structureLabel && imgLoaded && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10
            bg-black/55 backdrop-blur-sm text-white text-[11px] font-medium
            px-3 py-1.5 rounded-full max-w-[75%] text-center truncate
            shadow-lg pointer-events-none">
            {structureLabel}
          </div>
        )}

        {/* Badge zoom — esquina superior izquierda */}
        <div className="absolute top-3 left-3 z-10
          bg-black/45 backdrop-blur-sm text-white/80 text-[10px]
          font-mono tabular-nums px-2 py-1 rounded-full pointer-events-none
          transition-opacity duration-300"
        >
          {zoomPct}%
        </div>

        {/* Pista zoom — solo cuando está en 100% */}
        {zoom.scale === 1 && imgLoaded && (
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10
            text-white/30 text-[10px] pointer-events-none whitespace-nowrap">
            scroll · doble clic para hacer zoom
          </div>
        )}

        {/* ── Controles flotantes ───────────────────────────────── */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10
          flex items-center gap-1
          bg-slate-900/80 backdrop-blur-md
          rounded-2xl px-3 py-2 shadow-2xl
          border border-white/8">

          <button onClick={zoomOut} title="Alejar (−)"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-white/70
              hover:text-white hover:bg-white/10 transition-all active:scale-95">
            <ZoomOut size={16} />
          </button>

          <button onClick={reset} title="Restablecer zoom (0)"
            className="min-w-[3rem] h-8 px-2 text-center text-xs font-mono tabular-nums
              text-white/70 hover:text-white hover:bg-white/10 transition-all rounded-xl">
            {zoomPct}%
          </button>

          <button onClick={zoomIn} title="Acercar (+)"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-white/70
              hover:text-white hover:bg-white/10 transition-all active:scale-95">
            <ZoomIn size={16} />
          </button>

          <div className="w-px h-5 bg-white/15 mx-1" />

          <button onClick={reset} title="Centrar imagen (0)"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-white/70
              hover:text-white hover:bg-white/10 transition-all active:scale-95">
            <RotateCcw size={14} />
          </button>

          <button onClick={toggleFullscreen} title="Pantalla completa (F)"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-white/70
              hover:text-white hover:bg-white/10 transition-all active:scale-95">
            {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
