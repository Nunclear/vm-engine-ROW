import type { NodeProps } from '@xyflow/react';
import type { VNNodeData } from '../../editor/types';
import { BaseNode } from './BaseNode';

export function StartNode({ data }: NodeProps<VNNodeData>) {
  return <BaseNode color="bg-emerald-400" title={data.title} subtitle="Punto de entrada" />;
}

export function SceneNode({ data }: NodeProps<VNNodeData>) {
  return (
    <BaseNode color="bg-sky-400" title={data.title} subtitle="Escena">
      <div>Fondo: <span className="text-slate-400">{data.background}</span></div>
    </BaseNode>
  );
}

export function DialogueNode({ data }: NodeProps<VNNodeData>) {
  return (
    <BaseNode color="bg-blue-500" title={data.title} subtitle={data.character ?? 'Sin personaje'}>
      <p className="max-w-[260px] leading-relaxed text-slate-200">“{data.text}”</p>
    </BaseNode>
  );
}

export function ChoiceNode({ data }: NodeProps<VNNodeData>) {
  return (
    <BaseNode
      color="bg-violet-500"
      title={data.title}
      subtitle="Rama narrativa"
      outputs={(data.options ?? []).map((option) => ({ id: option.id, label: option.text }))}
    />
  );
}

export function VariableNode({ data }: NodeProps<VNNodeData>) {
  return (
    <BaseNode color="bg-lime-400" title={data.title} subtitle="Cambiar valor">
      <div>{data.variableName}: <span className="font-semibold text-lime-300">{String(data.variableValue)}</span></div>
    </BaseNode>
  );
}

export function EndNode({ data }: NodeProps<VNNodeData>) {
  return <BaseNode color="bg-rose-500" title={data.title} subtitle="Final de ruta" outputs={[]} />;
}

export const nodeTypes = {
  startNode: StartNode,
  sceneNode: SceneNode,
  dialogueNode: DialogueNode,
  choiceNode: ChoiceNode,
  variableNode: VariableNode,
  endNode: EndNode
};
