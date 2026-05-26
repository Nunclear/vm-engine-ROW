import type { VNProject } from '../editor/types';

function safeLabel(value: string) {
  return value.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
}

export function exportToRenPy(project: VNProject) {
  const lines: string[] = ['# Generado por VN Script Studio', 'label start:', ''];

  for (const node of project.nodes) {
    const data = node.data;

    if (data.kind === 'scene' && data.background) {
      lines.push(`    scene ${safeLabel(data.background.replace(/\..+$/, ''))}`);
    }

    if (data.kind === 'dialogue') {
      const character = safeLabel(data.character ?? 'narrator');
      const text = (data.text ?? '').replace(/"/g, '\\"');
      lines.push(`    ${character} "${text}"`);
    }

    if (data.kind === 'choice') {
      lines.push('    menu:');
      for (const option of data.options ?? []) {
        const target = project.edges.find((edge) => edge.source === node.id && edge.sourceHandle === option.id)?.target;
        lines.push(`        "${option.text}":`);
        lines.push(`            jump ${safeLabel(target ?? 'missing_target')}`);
      }
    }

    if (data.kind === 'setVariable' && data.variableName) {
      lines.push(`    $ ${safeLabel(data.variableName)} = "${data.variableValue}"`);
    }

    if (data.kind === 'end') {
      lines.push('    return');
    }

    lines.push('');
  }

  return lines.join('\n');
}
