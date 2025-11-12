/**
 * FlowBuilder Component
 *
 * Main orchestrator for the chatbot flow builder application.
 * Manages the React Flow canvas, node/edge state, drag-and-drop, and save validation.
 */

import { useCallback, useRef, useState, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  useReactFlow
} from '@xyflow/react';
import type { Connection, NodeTypes, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import TextNode from './TextNode';
import NodesPanel from './NodesPanel';
import SettingsPanel from './SettingsPanel';
import { NODE_TYPES_CONFIG } from '../types';
import type { TextNodeData, TextNode as TextNodeType } from '../types';

// Map of node type IDs to their React components
const nodeTypes: NodeTypes = {
  textNode: TextNode
};

// Simple counter for generating unique node IDs
let nodeId = 1;

function FlowBuilderInner() {
  // React Flow state hooks for managing nodes and edges
  const [nodes, setNodes, onNodesChange] = useNodesState<TextNodeType>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Tracks which node type is being dragged from the panel
  const draggedNodeType = useRef<string | null>(null);

  // Utility to convert screen coordinates to flow canvas coordinates
  const { screenToFlowPosition } = useReactFlow();

  // Drag and drop handlers for adding nodes from panel
  const onDragStart = useCallback((event: React.DragEvent, nodeType: string) => {
    draggedNodeType.current = nodeType;
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Creates a new node when dropped on the canvas
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = draggedNodeType.current;
      if (!type) return;

      const config = NODE_TYPES_CONFIG.find((c) => c.type === type);
      if (!config) return;

      // Convert mouse position to flow coordinates
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY
      });

      const newNode: TextNodeType = {
        id: `node-${nodeId++}`,
        type: 'textNode',
        position,
        data: { ...config.defaultData } as TextNodeData
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  /**
   * Connection handler with constraint enforcement
   * Rule: Each source handle can have only ONE outgoing edge
   */
  const onConnect = useCallback(
    (connection: Connection) => {
      // Check if source already has an outgoing connection
      const sourceHasEdge = edges.some(
        (edge) =>
          edge.source === connection.source &&
          edge.sourceHandle === connection.sourceHandle
      );

      if (sourceHasEdge) {
        console.warn('Source handle can only have one outgoing edge');
        return;
      }

      setEdges((eds) => addEdge(connection, eds));
    },
    [edges, setEdges]
  );

  const onNodeClick = useCallback((_event: React.MouseEvent, node: TextNodeType) => {
    setSelectedNodeId(node.id);
  }, []);

  const deselectNode = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  // Updates the text content of a node
  const updateNodeText = useCallback(
    (nodeId: string, newText: string) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: { ...node.data, text: newText }
            };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  /**
   * Save handler with flow validation
   * Validation rule: If there are 2+ nodes, at most ONE node can have no incoming edges
   * This ensures all nodes are connected in the flow
   */
  const handleSave = useCallback(() => {
    setSaveError(null);

    if (nodes.length <= 1) {
      console.log('Flow saved successfully!', { nodes, edges });
      alert('Flow saved successfully!');
      return;
    }

    // Find nodes without incoming connections
    const nodesWithoutIncoming = nodes.filter((node) => {
      const hasIncomingEdge = edges.some((edge) => edge.target === node.id);
      return !hasIncomingEdge;
    });

    // Error if more than one node is disconnected
    if (nodesWithoutIncoming.length > 1) {
      setSaveError('Cannot save Flow');
      console.error('Validation failed: Multiple nodes have empty target handles');
      setTimeout(() => setSaveError(null), 3000);
      return;
    }

    console.log('Flow saved successfully!', { nodes, edges });
    alert('Flow saved successfully!');
  }, [nodes, edges]);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId),
    [nodes, selectedNodeId]
  );

  return (
    <div className="w-full h-screen flex flex-col bg-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm z-10">
        <div className="flex items-center justify-between px-8 py-4 max-w-full relative">
          <h1 className="m-0 text-xl font-semibold text-gray-800">
            Chatbot Flow Builder
          </h1>
          {saveError && (
            <div className="absolute left-1/2 -translate-x-1/2 bg-red-50 text-red-700 px-6 py-2 rounded-md text-sm font-medium border border-red-200 animate-[slideDown_0.3s_ease-out]">
              {saveError}
            </div>
          )}
          <button
            className="bg-blue-600 text-white border-none px-6 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-colors hover:bg-blue-700"
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div
          className="flex-1 relative"
          onDrop={onDrop}
          onDragOver={onDragOver}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            onPaneClick={deselectNode}
          >
            <Background />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>

        {/* Conditional panel: Settings when node selected, otherwise Nodes panel */}
        {selectedNodeId ? (
          <SettingsPanel
            selectedNodeData={selectedNode?.data as TextNodeData}
            selectedNodeId={selectedNodeId}
            onTextChange={updateNodeText}
            onClose={deselectNode}
          />
        ) : (
          <NodesPanel onDragStart={onDragStart} />
        )}
      </div>
    </div>
  );
}

// Wrapper component to provide React Flow context
function FlowBuilder() {
  return (
    <ReactFlowProvider>
      <FlowBuilderInner />
    </ReactFlowProvider>
  );
}

export default FlowBuilder;
