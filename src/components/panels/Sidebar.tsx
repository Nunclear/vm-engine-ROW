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
  const addDialogueNode = useGraphStore((state) => state.addDialogueNode);

  return (
    <aside className="flex h-full w-72 flex-col border-r border-slate-800 bg-slate-950/95 p-4">
      <div className="mb-6">
        <div className="text-lg font-bold tracking-tight text-white">VN Script Studio</div>
        <div className="text-xs text-slate-400">Editor visual para novelas visuales</div>
      </div>

      <button
        onClick={addDialogueNode}
        className="mb-4 flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-violet-500"
      >
        <Plus size={18} /> Añadir diálogo
      </button>

      <div className="space-y-2">
        {tools.map((tool) => (
          <div key={tool.label} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-3 py-3 text-sm text-slate-200">
            <tool.icon size={18} className="text-violet-300" />
            {tool.label}
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white"><Save size={16} /> Consejo</div>
        <p className="text-xs leading-relaxed text-slate-400">
          Usa el inspector derecho para editar el nodo seleccionado. Luego exporta a JSON o Ren'Py.
        </p>
      </div>
    </aside>
  );
}
