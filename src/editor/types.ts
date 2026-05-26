export type VNNodeKind = 'start' | 'scene' | 'dialogue' | 'choice' | 'setVariable' | 'condition' | 'jump' | 'end';

export type ChoiceOption = {
  id: string;
  text: string;
  target?: string;
};

export type VNNodeData = {
  kind: VNNodeKind;
  title: string;
  character?: string;
  text?: string;
  background?: string;
  sprite?: string;
  variableName?: string;
  variableValue?: string | number | boolean;
  condition?: string;
  options?: ChoiceOption[];
};

export type VNProject = {
  id: string;
  name: string;
  nodes: Array<{ id: string; type: string; position: { x: number; y: number }; data: VNNodeData }>;
  edges: Array<{ id: string; source: string; target: string; sourceHandle?: string }>;
};

export type ProjectStatus = 'draft' | 'in-progress' | 'completed';

export type Project = {
  id: string;
  name: string;
  description?: string;
  createdAt: number; // timestamp
  lastModified: number; // timestamp
  thumbnail?: string;
  status: ProjectStatus;
  projectData: VNProject;
  metadata: {
    version: string;
  };
};

export type AppView = 'dashboard' | 'editor';
