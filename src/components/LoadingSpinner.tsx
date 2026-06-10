interface Props {
  fullscreen?: boolean;
}

export function LoadingSpinner({ fullscreen }: Props) {
  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-white/80 flex items-center justify-center z-50">
        <Spinner size="lg" />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center py-12">
      <Spinner size="md" />
    </div>
  );
}

function Spinner({ size }: { size: 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'w-12 h-12 border-4' : 'w-8 h-8 border-[3px]';
  return (
    <div
      className={`${cls} border-[#4285f4] border-t-transparent rounded-full animate-spin`}
      role="status"
      aria-label="Cargando"
    />
  );
}
