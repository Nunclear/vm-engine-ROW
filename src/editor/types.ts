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
