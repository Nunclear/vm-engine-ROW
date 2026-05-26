import { useGraphStore } from './editor/useGraphStore';
import { DashboardView } from './views/DashboardView';
import { EditorView } from './views/EditorView';

export function App() {
  const currentView = useGraphStore((state) => state.currentView);

  return currentView === 'dashboard' ? <DashboardView /> : <EditorView />;
}
