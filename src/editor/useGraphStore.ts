import { create } from 'zustand';
import { addEdge, applyEdgeChanges, applyNodeChanges, type Connection, type Edge, type EdgeChange, type Node, type NodeChange } from '@xyflow/react';
import { initialEdges, initialNodes } from './sampleProject';
import type { VNNodeData, VNProject } from './types';

type GraphState = {
  nodes: Node<VNNodeData>[];
  edges: Edge[];
  selectedNodeId?: string;
  setSelectedNodeId: (id?: string) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  updateNodeData: (id: string, data: Partial<VNNodeData>) => void;
  addDialogueNode: () => void;
  exportProject: () => VNProject;
};

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: initialNodes,
  edges: initialEdges,
  selectedNodeId: undefined,
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  onNodesChange: (changes) => set({ nodes: applyNodeChanges(changes, get().nodes) as Node<VNNodeData>[] }),
  onEdgesChange: (changes) => set({ edges: applyEdgeChanges(changes, get().edges) }),
  onConnect: (connection) => set({ edges: addEdge({ ...connection, animated: true }, get().edges) }),
  updateNodeData: (id, data) =>
    set({
      nodes: get().nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      )
    }),
  addDialogueNode: () => {
    const id = `dialogue_${Date.now()}`;
    set({
      nodes: [
        ...get().nodes,
        {
          id,
          type: 'dialogueNode',
          position: { x: 380, y: 380 },
          data: {
            kind: 'dialogue',
            title: 'Nuevo diálogo',
            character: 'Personaje',
            text: 'Escribe aquí el diálogo...'
          }
        }
      ]
    });
  },
  exportProject: () => ({
    id: 'demo-project',
    name: 'Demo visual novel',
    nodes: get().nodes.map((node) => ({
      id: node.id,
      type: node.type ?? 'default',
      position: node.position,
      data: node.data
    })),
    edges: get().edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle ?? undefined
    }))
  })
}));
