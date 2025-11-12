import { NODE_TYPES_CONFIG } from '../types';

interface NodesPanelProps {
  onDragStart: (event: React.DragEvent, nodeType: string) => void;
}

function NodesPanel({ onDragStart }: NodesPanelProps) {
  return (
    <aside className="w-[280px] bg-white border-l border-gray-200 flex flex-col shadow-[-2px_0_8px_rgba(0,0,0,0.05)]">
      <div className="px-5 py-4 font-semibold text-sm text-gray-800 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
        Nodes
      </div>

      <div className="p-4 flex flex-col gap-3">
        {NODE_TYPES_CONFIG.map((nodeConfig) => (
          <div
            key={nodeConfig.type}
            className="flex items-center gap-3 px-4 py-3 bg-gradient-to-br from-teal-200 to-teal-300 border border-gray-300 rounded-lg cursor-grab transition-all hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing active:translate-y-0 shadow-sm"
            draggable
            onDragStart={(event) => onDragStart(event, nodeConfig.type)}
          >
            <span className="text-xl">{nodeConfig.icon}</span>
            <span className="font-medium text-sm text-gray-800">{nodeConfig.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto px-5 py-4 text-xs text-gray-500 text-center border-t border-gray-200 bg-gray-50">
        Drag a node to the canvas to add it to your flow
      </div>
    </aside>
  );
}

export default NodesPanel;
