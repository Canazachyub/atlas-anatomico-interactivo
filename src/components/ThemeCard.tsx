import {
  Brain, Heart, Bone, Utensils, Wind, Activity,
  BookOpen, Dumbbell, FlaskConical, Eye, Stethoscope, Hand,
} from 'lucide-react';
import type { Tema } from '../types';

interface Props {
  theme: Tema;
  onClick: () => void;
}

function ThemeIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  const cls = 'w-10 h-10';

  if (lower.includes('tórax') || lower.includes('torax')) return <Activity className={cls} />;
  if (lower.includes('abdomen')) return <Stethoscope className={cls} />;
  if (lower.includes('superior')) return <Hand className={cls} />;
  if (lower.includes('inferior')) return <Bone className={cls} />;
  if (lower.includes('pelvis') || lower.includes('pélvis')) return <Bone className={cls} />;
  if (lower.includes('nervioso')) return <Brain className={cls} />;
  if (lower.includes('cardiovascular') || lower.includes('cardio')) return <Heart className={cls} />;
  if (lower.includes('musculo') || lower.includes('músculo') || lower.includes('esquelético')) return <Dumbbell className={cls} />;
  if (lower.includes('digestivo')) return <Utensils className={cls} />;
  if (lower.includes('respiratorio')) return <Wind className={cls} />;
  if (lower.includes('hueso') || lower.includes('óseo')) return <Bone className={cls} />;
  if (lower.includes('endocrino')) return <FlaskConical className={cls} />;
  if (lower.includes('visual') || lower.includes('ojo')) return <Eye className={cls} />;
  return <BookOpen className={cls} />;
}

const COLORS = [
  { bg: 'from-blue-500 to-blue-600',    icon: 'text-white', badge: 'bg-blue-700/50' },
  { bg: 'from-violet-500 to-purple-600', icon: 'text-white', badge: 'bg-violet-700/50' },
  { bg: 'from-emerald-500 to-teal-600',  icon: 'text-white', badge: 'bg-emerald-700/50' },
  { bg: 'from-rose-500 to-pink-600',     icon: 'text-white', badge: 'bg-rose-700/50' },
  { bg: 'from-amber-500 to-orange-600',  icon: 'text-white', badge: 'bg-amber-700/50' },
  { bg: 'from-cyan-500 to-sky-600',      icon: 'text-white', badge: 'bg-cyan-700/50' },
];

function colorFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xfffff;
  return COLORS[hash % COLORS.length];
}

export function ThemeCard({ theme, onClick }: Props) {
  const color = colorFor(theme.name);
  return (
    <div
      className="tema-card group"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      {/* Área de icono con gradiente */}
      <div className={`bg-gradient-to-br ${color.bg} px-4 py-6 flex flex-col items-center gap-3`}>
        <div className={`${color.icon} opacity-95`}>
          <ThemeIcon name={theme.name} />
        </div>
      </div>

      {/* Nombre */}
      <div className="px-3 py-3 text-center">
        <p className="text-sm font-semibold text-slate-700 leading-tight group-hover:text-blue-700 transition-colors">
          {theme.name}
        </p>
      </div>
    </div>
  );
}
