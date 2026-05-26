import type { Edge, Node } from '@xyflow/react';
import type { VNNodeData } from './types';

export const initialNodes: Node<VNNodeData>[] = [
  {
    id: 'start',
    type: 'startNode',
    position: { x: 80, y: 160 },
    data: { kind: 'start', title: 'Inicio' }
  },
  {
    id: 'scene_school',
    type: 'sceneNode',
    position: { x: 330, y: 140 },
    data: { kind: 'scene', title: 'Escena: Escuela', background: 'bg_classroom.png' }
  },
  {
    id: 'dialogue_ana_1',
    type: 'dialogueNode',
    position: { x: 620, y: 110 },
    data: {
      kind: 'dialogue',
      title: 'Diálogo',
      character: 'Ana',
      sprite: 'ana_happy.png',
      text: 'Hola, ¿quieres venir conmigo después de clases?'
    }
  },
  {
    id: 'choice_invitation',
    type: 'choiceNode',
    position: { x: 930, y: 120 },
    data: {
      kind: 'choice',
      title: 'Decisión',
      options: [
        { id: 'yes', text: 'Aceptar invitación' },
        { id: 'no', text: 'Rechazar amablemente' }
      ]
    }
  },
  {
    id: 'trust_plus',
    type: 'variableNode',
    position: { x: 1230, y: 20 },
    data: { kind: 'setVariable', title: 'Variable', variableName: 'confianza', variableValue: '+1' }
  },
  {
    id: 'trust_minus',
    type: 'variableNode',
    position: { x: 1230, y: 240 },
    data: { kind: 'setVariable', title: 'Variable', variableName: 'confianza', variableValue: '-1' }
  },
  {
    id: 'end_good',
    type: 'endNode',
    position: { x: 1510, y: 20 },
    data: { kind: 'end', title: 'Final: Ruta Ana' }
  },
  {
    id: 'end_neutral',
    type: 'endNode',
    position: { x: 1510, y: 240 },
    data: { kind: 'end', title: 'Final: Casa' }
  }
];

export const initialEdges: Edge[] = [
  { id: 'e1', source: 'start', target: 'scene_school' },
  { id: 'e2', source: 'scene_school', target: 'dialogue_ana_1' },
  { id: 'e3', source: 'dialogue_ana_1', target: 'choice_invitation' },
  { id: 'e4', source: 'choice_invitation', sourceHandle: 'yes', target: 'trust_plus' },
  { id: 'e5', source: 'choice_invitation', sourceHandle: 'no', target: 'trust_minus' },
  { id: 'e6', source: 'trust_plus', target: 'end_good' },
  { id: 'e7', source: 'trust_minus', target: 'end_neutral' }
];
