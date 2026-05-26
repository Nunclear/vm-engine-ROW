import { BookOpen, GitBranch, Image, MessageSquare, Music, Plus, Save, Variable } from 'lucide-react';
import { useGraphStore } from '../../editor/useGraphStore';

const tools = [
  { icon: BookOpen, label: 'Escena' },
  { icon: MessageSquare, label: 'Diálogo' },
  { icon: GitBranch, label: 'Decisión' },
  { icon: Variable, label: 'Variable' },
  { icon: Image, label: 'Fondo' },
  { icon: Music, label: 'Audio' }
];

export function Sidebar() {
  const { addDialogueNode } = useGraphStore();

  return (
    <aside className="flex h-full flex-col border-r border-slate-800 bg-slate-950/95 p-4 overflow-y-auto">
      <div className="mb-6">
        <div className="text-lg font-bold tracking-tight text-white">VN Script Studio</div>
        <div className="text-xs text-slate-400">Editor visual para novelas visuales</div>
      </div>

      <button
        onClick={addDialogueNode}
        className="mb-4 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 active:bg-violet-700 duration-200 w-full"
        title="Añadir un nodo de diálogo (D)"
      >
        <Plus size={18} /> Añadir diálogo
      </button>

      <div className="space-y-2 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Herramientas</div>
        {tools.map((tool) => (
          <div
            key={tool.label}
            className="flex items-center gap-3 rounded-lg border border-slate-800/50 bg-slate-900/50 px-3 py-3 text-sm text-slate-200 transition hover:border-violet-600/30 hover:bg-slate-800/50 cursor-default"
          >
            <tool.icon size={18} className="text-violet-300/70 flex-shrink-0" />
            <span className="truncate">{tool.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-xl border border-slate-800/50 bg-slate-900/50 p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Save size={16} className="text-violet-400 flex-shrink-0" />
          Consejo
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          Usa el inspector derecho para editar nodos. Exporta a JSON desde la barra superior.
        </p>
      </div>
    </aside>
  );
}
