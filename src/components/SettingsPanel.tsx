import type { TextNodeData } from '../types';

interface SettingsPanelProps {
  selectedNodeData: TextNodeData | null;
  selectedNodeId: string | null;
  onTextChange: (nodeId: string, newText: string) => void;
  onClose: () => void;
}

function SettingsPanel({
  selectedNodeData,
  selectedNodeId,
  onTextChange,
  onClose
}: SettingsPanelProps) {
  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (selectedNodeId) {
      onTextChange(selectedNodeId, event.target.value);
    }
  };

  return (
    <aside className="w-[280px] bg-white border-l border-gray-200 flex flex-col shadow-[-2px_0_8px_rgba(0,0,0,0.05)]">
      <div className="px-5 py-4 font-semibold text-sm text-gray-800 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
        <button
          className="bg-transparent border-none text-xl cursor-pointer px-2 py-1 text-gray-600 hover:text-blue-600 transition-colors leading-none"
          onClick={onClose}
          title="Back to nodes panel"
        >
          ←
        </button>
        <span>Message</span>
      </div>

      <div className="px-5 py-4 flex flex-col gap-3">
        <label className="text-sm font-medium text-gray-600">Text</label>
        <textarea
          className="w-full px-3 py-3 border border-gray-300 rounded-md text-sm resize-y min-h-[80px] transition-colors focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10"
          value={selectedNodeData?.text || ''}
          onChange={handleTextChange}
          placeholder="Enter message text..."
          rows={4}
        />
      </div>

      <div className="mt-auto px-5 py-4 text-xs text-gray-500 text-center border-t border-gray-200 bg-gray-50">
        Edit the message text for this node
      </div>
    </aside>
  );
}

export default SettingsPanel;
