import type { Project } from '../editor/types';

interface ProjectCardProps {
  project: Project;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Pick<Project, 'name' | 'description' | 'status'>>) => void;
}

export function ProjectCard({ project, onOpen, onDelete }: ProjectCardProps) {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const statusColors = {
    draft: {
      bg: 'bg-slate-700/30',
      text: 'text-slate-300',
      label: 'Borrador'
    },
    'in-progress': {
      bg: 'bg-cyan-600/30',
      text: 'text-cyan-300',
      label: 'En progreso'
    },
    completed: {
      bg: 'bg-emerald-600/30',
      text: 'text-emerald-300',
      label: 'Completado'
    }
  };

  const getGradientColor = () => {
    const colors = [
      'from-violet-600/10 to-violet-900/10',
      'from-cyan-600/10 to-cyan-900/10',
      'from-emerald-600/10 to-emerald-900/10',
      'from-rose-600/10 to-rose-900/10'
    ];
    return colors[project.id.length % colors.length];
  };

  return (
    <div className="group relative rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur transition hover:border-violet-600/50 hover:bg-slate-800/50 hover:shadow-xl hover:shadow-violet-600/10 overflow-hidden">
      {/* Status Badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[project.status].bg} ${statusColors[project.status].text}`}>
          {statusColors[project.status].label}
        </span>
      </div>

      {/* Thumbnail area */}
      <div className={`h-36 bg-gradient-to-br ${getGradientColor()} flex items-center justify-center border-b border-slate-800 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-5 bg-gradient-to-t from-slate-900"></div>
        <div className="text-5xl relative z-10">📖</div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div>
          <h3 className="font-bold text-white line-clamp-2 text-sm">{project.name}</h3>
        </div>

        {/* Description */}
        {project.description && (
          <p className="text-xs text-slate-400 line-clamp-2">{project.description}</p>
        )}

        {/* Meta Info */}
        <div className="space-y-2 border-t border-slate-800/50 pt-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Creado</span>
            <span className="text-slate-400">{formatDate(project.createdAt)}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Modificado</span>
            <span className="text-slate-400">{formatDate(project.lastModified)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onOpen(project.id)}
            className="flex-1 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-violet-500 active:bg-violet-700"
          >
            Abrir
          </button>
          <button
            onClick={() => onDelete(project.id)}
            className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 transition hover:border-red-600 hover:text-red-400 hover:bg-red-950/20"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
