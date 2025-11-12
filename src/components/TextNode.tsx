import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { TextNode as TextNodeType } from '../types';

/**
 * TextNode Component - Custom node for displaying messages in the chatbot flow
 *
 * Handles:
 * - Target handle (left): Accepts incoming connections from other nodes
 * - Source handle (right): Creates outgoing connections (limited to one per node)
 *
 * The node displays a message header and editable text content
 */
function TextNode({ data, selected }: NodeProps<TextNodeType>) {
  return (
    <div
      className={`
        bg-white border rounded-lg min-w-[200px] shadow-md transition-shadow
        ${selected ? 'border-blue-600 ring-2 ring-blue-600/20' : 'border-gray-300'}
      `}
    >
      {/* Target handle on left side - accepts multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-blue-600 border-2 border-white rounded-full hover:bg-blue-700 hover:scale-110"
        isConnectable={true}
      />

      <div className="flex items-center gap-2 px-3 py-2.5 bg-gradient-to-br from-teal-200 to-teal-300 rounded-t-lg border-b border-gray-300 font-medium text-sm text-gray-800">
        <span className="text-base">💬</span>
        <span className="flex-1">Send Message</span>
      </div>

      <div className="px-3 py-3 text-sm text-gray-600 min-h-[40px] break-words">
        {data.text || 'Click to edit message'}
      </div>

      {/* Source handle on right side - only one outgoing connection allowed (enforced in FlowBuilder) */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-blue-600 border-2 border-white rounded-full hover:bg-blue-700 hover:scale-110"
        isConnectable={true}
      />
    </div>
  );
}

// Memoized to prevent unnecessary re-renders when parent updates
export default memo(TextNode);
