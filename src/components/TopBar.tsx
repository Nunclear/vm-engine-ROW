import { Save, Download, Upload, Home } from 'lucide-react';
import { useGraphStore } from '../editor/useGraphStore';
import { Button } from './ui/Button';

export function TopBar() {
  const { currentProjectId, projects, saveCurrentProject, setView, exportProject } = useGraphStore();
  const currentProject = projects.find(p => p.id === currentProjectId);

  const handleSave = () => {
    saveCurrentProject();
  };

  const handleExport = () => {
    const vnProject = exportProject();
    const dataStr = JSON.stringify(vnProject, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${vnProject.name.replace(/\s+/g, '-')}.vn.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleBackToDashboard = () => {
    saveCurrentProject();
    setView('dashboard');
  };

  return (
    <div className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-40 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            onClick={handleBackToDashboard}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition px-3 py-2 rounded-lg hover:bg-slate-800"
            title="Volver al dashboard"
          >
            <Home size={18} />
          </button>
          <div>
            <h2 className="font-semibold text-white text-sm">{currentProject?.name || 'Proyecto sin nombre'}</h2>
            <p className="text-xs text-slate-400">Proyecto • Modo edición</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSave}
            title="Guardar proyecto (Ctrl+S)"
          >
            <Save size={16} />
            Guardar
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            title="Exportar a JSON"
          >
            <Download size={16} />
            Exportar
          </Button>
        </div>
      </div>
    </div>
  );
}
