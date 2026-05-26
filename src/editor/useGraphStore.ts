import { create } from 'zustand';
import { addEdge, applyEdgeChanges, applyNodeChanges, type Connection, type Edge, type EdgeChange, type Node, type NodeChange } from '@xyflow/react';
import { initialEdges, initialNodes } from './sampleProject';
import type { VNNodeData, VNProject, Project, AppView } from './types';
import * as projectStorage from '../utils/projectStorage';

type GraphState = {
  // View management
  currentView: AppView;
  setView: (view: AppView) => void;

  // Project management
  projects: Project[];
  currentProjectId: string | null;
  setProjects: (projects: Project[]) => void;
  createProject: (name: string, description?: string) => string;
  openProject: (id: string) => void;
  deleteProject: (id: string) => void;
  updateProjectMetadata: (id: string, updates: Partial<Pick<Project, 'name' | 'description' | 'status'>>) => void;
  saveCurrentProject: () => void;

  // Editor state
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

export const useGraphStore = create<GraphState>((set, get) => {
  // Load initial state from localStorage
  const savedProjects = projectStorage.getAllProjects();
  const lastProjectId = projectStorage.getLastProjectId();
  const initialProject = lastProjectId
    ? savedProjects.find(p => p.id === lastProjectId)
    : savedProjects[0];

  const initialState: Partial<GraphState> = {
    currentView: 'dashboard',
    projects: savedProjects,
    currentProjectId: initialProject?.id ?? null,
    nodes: initialProject?.projectData.nodes || initialNodes,
    edges: initialProject?.projectData.edges || initialEdges,
    selectedNodeId: undefined,
  };

  return {
    ...initialState,

    // View management
    setView: (view) => set({ currentView: view }),

    // Project management
    setProjects: (projects) => {
      projectStorage.saveProjects(projects);
      set({ projects });
    },

    createProject: (name, description) => {
      const id = projectStorage.generateProjectId();
      const now = Date.now();
      const newProject: Project = {
        id,
        name,
        description,
        createdAt: now,
        lastModified: now,
        status: 'draft',
        projectData: {
          id,
          name,
          nodes: initialNodes,
          edges: initialEdges,
        },
        metadata: {
          version: '1.0',
        },
      };

      const updated = [...get().projects, newProject];
      projectStorage.saveProjects(updated);
      set({ projects: updated });
      return id;
    },

    openProject: (id) => {
      const project = get().projects.find(p => p.id === id);
      if (project) {
        projectStorage.setLastProjectId(id);
        set({
          currentProjectId: id,
          currentView: 'editor',
          nodes: project.projectData.nodes,
          edges: project.projectData.edges,
          selectedNodeId: undefined,
        });
      }
    },

    deleteProject: (id) => {
      projectStorage.deleteProject(id);
      const updated = get().projects.filter(p => p.id !== id);
      
      if (get().currentProjectId === id) {
        set({
          projects: updated,
          currentProjectId: null,
          currentView: 'dashboard',
          nodes: initialNodes,
          edges: initialEdges,
        });
      } else {
        set({ projects: updated });
      }
    },

    updateProjectMetadata: (id, updates) => {
      const projects = get().projects.map(p =>
        p.id === id
          ? { ...p, ...updates, lastModified: Date.now() }
          : p
      );
      projectStorage.saveProjects(projects);
      set({ projects });
    },

    saveCurrentProject: () => {
      const currentId = get().currentProjectId;
      if (!currentId) return;

      const project = get().projects.find(p => p.id === currentId);
      if (project) {
        const updated = {
          ...project,
          projectData: {
            ...project.projectData,
            nodes: get().nodes,
            edges: get().edges,
          },
          lastModified: Date.now(),
        };
        projectStorage.saveProject(updated);
        
        const allProjects = get().projects.map(p =>
          p.id === currentId ? updated : p
        );
        set({ projects: allProjects });
      }
    },

    // Editor state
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
    exportProject: () => {
      const currentId = get().currentProjectId;
      const project = get().projects.find(p => p.id === currentId);
      const name = project?.name ?? 'Exported Project';

      return {
        id: currentId ?? 'unknown',
        name,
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
      };
    },
  };
});
