import { Handle, Position } from '@xyflow/react';
import type { ReactNode } from 'react';

type Props = {
  color: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  outputs?: Array<{ id: string; label: string }>;
};

export function BaseNode({ color, title, subtitle, children, outputs }: Props) {
  return (
    <div className="min-w-[220px] rounded-2xl border border-slate-700 bg-slate-900/95 shadow-xl shadow-black/30">
      <Handle type="target" position={Position.Left} />
      <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
        <div className={`h-3 w-3 rounded-full ${color}`} />
        <div>
          <div className="text-sm font-semibold text-white">{title}</div>
          {subtitle && <div className="text-xs text-slate-400">{subtitle}</div>}
        </div>
      </div>
      <div className="space-y-2 px-4 py-3 text-sm text-slate-200">{children}</div>
      {outputs?.length ? (
        <div className="border-t border-slate-800 px-4 py-2">
          {outputs.map((output) => (
            <div key={output.id} className="relative py-1 text-xs text-slate-300">
              {output.label}
              <Handle id={output.id} type="source" position={Position.Right} className="!top-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <Handle type="source" position={Position.Right} />
      )}
    </div>
  );
}
