import { useState, useEffect } from 'react';

interface CreateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (name: string, description?: string) => void;
}

export function CreateProjectDialog({ open, onOpenChange, onCreate }: CreateProjectDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!open) {
      setName('');
      setDescription('');
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate(name, description || undefined);
      setName('');
      setDescription('');
      onOpenChange(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onOpenChange(false);
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-200"
        onClick={handleBackdropClick}
      />

      {/* Dialog */}
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-700 bg-slate-900 p-6 sm:p-8 shadow-2xl mx-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Crear Nuevo Proyecto</h2>
          <p className="text-sm text-slate-400">Comienza tu próxima novela visual</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name input */}
          <div className="space-y-2">
            <label htmlFor="project-name" className="block text-sm font-semibold text-slate-200">
              Nombre del Proyecto
            </label>
            <input
              id="project-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Por ejemplo: La Leyenda Perdida..."
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              autoFocus
            />
          </div>

          {/* Description input */}
          <div className="space-y-2">
            <label htmlFor="project-description" className="block text-sm font-semibold text-slate-200">
              Descripción <span className="text-xs text-slate-400">(Opcional)</span>
            </label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe tu proyecto. Qué es la historia, género, etc..."
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex-1 rounded-lg border border-slate-700 px-4 py-3 font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800/50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-500 active:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!name.trim()}
            >
              Crear Proyecto
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
