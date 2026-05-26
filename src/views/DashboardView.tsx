import { useState } from 'react';
import { useGraphStore } from '../editor/useGraphStore';
import { ProjectCard } from '../components/ProjectCard';
import { CreateProjectDialog } from '../components/CreateProjectDialog';

export function DashboardView() {
  const { projects, openProject, deleteProject, updateProjectMetadata, createProject } = useGraphStore();
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const handleCreateProject = (name: string, description?: string) => {
    createProject(name, description);
    setShowCreateDialog(false);
  };

  const handleOpenProject = (id: string) => {
    openProject(id);
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('¿Está seguro que desea eliminar este proyecto?')) {
      deleteProject(id);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-violet-600 flex-shrink-0">
              <span className="text-lg font-bold">🎭</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-white truncate">Nunclear VN Builder</h1>
              <p className="text-xs text-slate-400 hidden sm:block">Motor modular de novelas visuales</p>
            </div>
          </div>
          <button
            onClick={() => setShowCreateDialog(true)}
            className="inline-flex items-center gap-1 sm:gap-2 rounded-lg bg-violet-600 px-3 sm:px-4 py-2 font-semibold text-white text-sm sm:text-base transition hover:bg-violet-500 active:bg-violet-700 flex-shrink-0"
          >
            <span className="hidden sm:inline">+</span>
            <span className="hidden sm:inline">Nuevo Proyecto</span>
            <span className="sm:hidden">Nuevo</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900 py-16 sm:py-24 px-4">
            <div className="text-6xl sm:text-7xl mb-4 sm:mb-6 opacity-50">📚</div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 text-center">No hay proyectos todavía</h2>
            <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-8 max-w-sm text-center">Comienza creando tu primer proyecto para empezar a construir tu novela visual</p>
            <button
              onClick={() => setShowCreateDialog(true)}
              className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white text-sm sm:text-base transition hover:bg-violet-500"
            >
              Crear Primer Proyecto
            </button>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white mb-2">Mis Proyectos</h2>
              <p className="text-xs sm:text-sm text-slate-400">{projects.length} proyecto{projects.length !== 1 ? 's' : ''} guardado{projects.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {projects
                .sort((a, b) => b.lastModified - a.lastModified)
                .map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpen={handleOpenProject}
                    onDelete={handleDeleteProject}
                    onUpdate={updateProjectMetadata}
                  />
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Project Dialog */}
      <CreateProjectDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onCreate={handleCreateProject}
      />
    </main>
  );
}
