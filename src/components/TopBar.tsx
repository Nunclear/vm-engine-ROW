import { Save, Download, Home, Menu, X, RotateCcw, RotateCw, Eye, Check } from 'lucide-react';
import { useState } from 'react';
import { useGraphStore } from '../editor/useGraphStore';
import { useLayoutState } from '../hooks/useLayoutState';
import { Button } from './ui/Button';

export function TopBar() {
  const { currentProjectId, projects, saveCurrentProject, setView, exportProject } = useGraphStore();
  const { toggleLeftSidebar, toggleRightSidebar } = useLayoutState();
  const currentProject = projects.find(p => p.id === currentProjectId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-40">
      {/* Desktop/Tablet Top Bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* Mobile Header */}
        <div className="flex lg:hidden items-center justify-between mb-3">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              onClick={handleBackToDashboard}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition flex-shrink-0"
              title="Volver al dashboard"
            >
              <Home size={16} />
            </button>
            <h2 className="font-semibold text-white text-sm truncate">{currentProject?.name || 'Sin nombre'}</h2>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition flex-shrink-0"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Main Top Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Section - Desktop/Tablet */}
          <div className="hidden lg:flex items-center gap-6">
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

          {/* Center Actions - Desktop/Tablet */}
          <div className="hidden sm:flex items-center gap-1 flex-wrap justify-center flex-1">
            <button
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Deshacer"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">Deshacer</span>
            </button>
            <button
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Rehacer"
            >
              <RotateCw size={14} />
              <span className="hidden sm:inline">Rehacer</span>
            </button>
            <div className="h-6 w-px bg-slate-800 mx-1"></div>
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Guardar (Ctrl+S)"
            >
              <Save size={14} />
              <span className="hidden sm:inline">Guardar</span>
            </button>
            <button
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Validar reglas"
            >
              <Check size={14} />
              <span className="hidden sm:inline">Validar reglas</span>
            </button>
            <button
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Probar novela visual"
            >
              <Eye size={14} />
              <span className="hidden sm:inline">Probar novela visual</span>
            </button>
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Exportar JSON"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Exportar JSON</span>
            </button>
          </div>

          {/* Right Section - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => toggleLeftSidebar()}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Toggle proyecto panel"
            >
              <Menu size={16} />
            </button>
            <button
              onClick={() => toggleRightSidebar()}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Toggle inspector panel"
            >
              <Menu size={16} />
            </button>
          </div>

          {/* Mobile Actions Compact */}
          <div className="flex sm:hidden items-center gap-1">
            <button
              onClick={handleSave}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Guardar"
            >
              <Save size={16} />
            </button>
            <button
              onClick={handleExport}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title="Exportar"
            >
              <Download size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900/50 px-4 py-3 space-y-2">
          <button className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Deshacer
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Rehacer
          </button>
          <button onClick={handleSave} className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Guardar
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Validar reglas
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Probar novela visual
          </button>
          <button onClick={handleExport} className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition">
            Exportar JSON
          </button>
        </div>
      )}
    </div>
  );
}
