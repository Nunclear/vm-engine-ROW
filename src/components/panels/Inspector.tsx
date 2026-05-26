import { useMemo } from 'react';
import { Download } from 'lucide-react';
import { useGraphStore } from '../../editor/useGraphStore';
import { exportToRenPy } from '../../exporters/renpyExporter';

export function Inspector() {
  const { nodes, selectedNodeId, updateNodeData, exportProject } = useGraphStore();
  const selectedNode = useMemo(() => nodes.find((node) => node.id === selectedNodeId), [nodes, selectedNodeId]);

  const download = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="flex h-full w-80 flex-col border-l border-slate-800 bg-slate-950/95 p-4">
      <div className="mb-4">
        <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Inspector</div>
        <div className="text-lg font-semibold text-white">Propiedades</div>
      </div>

      {!selectedNode ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
          Selecciona un nodo del lienzo para editarlo.
        </div>
      ) : (
        <div className="space-y-4">
          <label className="block text-sm text-slate-300">
            Título
            <input
              value={selectedNode.data.title}
              onChange={(event) => updateNodeData(selectedNode.id, { title: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-violet-400"
            />
          </label>

          {selectedNode.data.kind === 'dialogue' && (
            <>
              <label className="block text-sm text-slate-300">
                Personaje
                <input
                  value={selectedNode.data.character ?? ''}
                  onChange={(event) => updateNodeData(selectedNode.id, { character: event.target.value })}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-violet-400"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Texto
                <textarea
                  value={selectedNode.data.text ?? ''}
                  onChange={(event) => updateNodeData(selectedNode.id, { text: event.target.value })}
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-violet-400"
                />
              </label>
            </>
          )}
        </div>
      )}

      <div className="mt-auto space-y-3">
        <button
          onClick={() => download('project.json', JSON.stringify(exportProject(), null, 2))}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <Download size={16} /> Exportar JSON
        </button>
        <button
          onClick={() => download('script.rpy', exportToRenPy(exportProject()))}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-500"
        >
          <Download size={16} /> Exportar Ren'Py
        </button>
      </div>
    </aside>
  );
}
