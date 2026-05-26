import { Play } from 'lucide-react';
import { useGraphStore } from '../../editor/useGraphStore';
import { runPreview } from '../../engine/runtime';

export function Preview() {
  const nodes = useGraphStore((state) => state.nodes);
  const edges = useGraphStore((state) => state.edges);
  const preview = runPreview(nodes, edges);

  return (
    <section className="absolute bottom-6 left-1/2 z-10 w-[640px] -translate-x-1/2 rounded-3xl border border-slate-700 bg-slate-950/90 p-4 shadow-2xl backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-white"><Play size={16} /> Preview rápido</div>
        <div className="text-xs text-slate-500">{preview.steps.length} pasos detectados</div>
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-4">
        <div className="mb-2 text-xs uppercase tracking-[0.2em] text-violet-300">{preview.currentCharacter}</div>
        <p className="min-h-[56px] text-sm leading-relaxed text-slate-100">{preview.currentText}</p>
      </div>
    </section>
  );
}
