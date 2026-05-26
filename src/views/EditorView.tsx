import { Background, Controls, MiniMap, ReactFlow } from '@xyflow/react';
import { Sidebar } from '../components/panels/Sidebar';
import { Inspector } from '../components/panels/Inspector';
import { Preview } from '../components/panels/Preview';
import { TopBar } from '../components/TopBar';
import { Drawer } from '../components/ui/Drawer';
import { nodeTypes } from '../components/nodes/Nodes';
import { useGraphStore } from '../editor/useGraphStore';
import { useLayoutState } from '../hooks/useLayoutState';

export function EditorView() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNodeId
  } = useGraphStore();

  const { leftSidebarOpen, rightSidebarOpen, toggleLeftSidebar, toggleRightSidebar } = useLayoutState();

  return (
    <main className="flex h-screen w-screen flex-col bg-slate-950 text-white">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Desktop */}
        <div className="hidden lg:flex lg:flex-col lg:w-72 border-r border-slate-800 bg-slate-950/95">
          <Sidebar />
        </div>

        {/* Left Drawer - Mobile/Tablet */}
        <Drawer
          open={leftSidebarOpen}
          onClose={toggleLeftSidebar}
          side="left"
        >
          <Sidebar />
        </Drawer>

        {/* Center Canvas */}
        <section className="relative flex-1">
          <div className="absolute left-6 top-6 z-10 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 shadow-xl backdrop-blur hidden sm:block">
            <div className="text-sm font-semibold text-white">Lienzo narrativo</div>
            <div className="text-xs text-slate-400">Conecta escenas, diálogos y decisiones</div>
          </div>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(undefined)}
            fitView
          >
            <Background gap={24} size={1} />
            <Controls />
            <MiniMap pannable zoomable />
          </ReactFlow>
          <Preview />
        </section>

        {/* Right Sidebar - Desktop */}
        <div className="hidden lg:flex lg:flex-col lg:w-72 border-l border-slate-800 bg-slate-950/95">
          <Inspector />
        </div>

        {/* Right Drawer - Mobile/Tablet */}
        <Drawer
          open={rightSidebarOpen}
          onClose={toggleRightSidebar}
          side="right"
        >
          <Inspector />
        </Drawer>
      </div>
    </main>
  );
}
