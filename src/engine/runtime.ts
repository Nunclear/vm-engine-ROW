import type { Edge, Node } from '@xyflow/react';
import type { VNNodeData } from '../editor/types';

export function runPreview(nodes: Node<VNNodeData>[], edges: Edge[]) {
  const steps: Node<VNNodeData>[] = [];
  let current = nodes.find((node) => node.data.kind === 'start');
  const visited = new Set<string>();

  while (current && !visited.has(current.id) && steps.length < 20) {
    visited.add(current.id);
    steps.push(current);
    const nextEdge = edges.find((edge) => edge.source === current?.id);
    current = nodes.find((node) => node.id === nextEdge?.target);
  }

  const firstDialogue = steps.find((node) => node.data.kind === 'dialogue');

  return {
    steps,
    currentCharacter: firstDialogue?.data.character ?? 'Narrador',
    currentText: firstDialogue?.data.text ?? 'Pulsa Play para probar tu novela visual.'
  };
}
