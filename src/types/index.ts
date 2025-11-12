import type { Node } from '@xyflow/react';

// Custom data structure for text/message nodes
export type TextNodeData = {
  text: string;
};

// Type definition for text nodes used in React Flow
export type TextNode = Node<TextNodeData, 'textNode'>;

// Configuration interface for different node types
// Makes it easy to add new node types in the future
export interface NodeTypeConfig {
  type: string;
  label: string;
  icon: string;
  defaultData: Record<string, any>;
}

// Centralized configuration for all available node types
// To add a new node type:
// 1. Add a new entry here with type, label, icon, and defaultData
// 2. Create the corresponding component
// 3. Register it in nodeTypes object in FlowBuilder.tsx
export const NODE_TYPES_CONFIG: NodeTypeConfig[] = [
  {
    type: 'textNode',
    label: 'Message',
    icon: '💬',
    defaultData: { text: 'test message' }
  }
];
