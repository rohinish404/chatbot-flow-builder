# Chatbot Flow Builder

A simple and extensible chatbot flow builder built with React and React Flow. This application allows users to visually design chatbot conversation flows by connecting message nodes in a drag-and-drop interface.

## Demo

> https://chatbot-flow-builder-omega-nine.vercel.app/

## Features

- **Drag and Drop Interface**: Easily add message nodes to the canvas by dragging from the side panel
- **Visual Flow Building**: Connect nodes horizontally (left to right) to create conversation flows
- **Node Editing**: Click on any node to edit its message text in real-time
- **Source Handle Constraint**: Each node can have only one outgoing connection
- **Flow Validation**: Prevents saving incomplete flows where multiple nodes have no incoming connections
- **Extensible Architecture**: Easily add new node types by extending the configuration

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **React Flow (@xyflow/react)** - Flow diagram library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling framework
- **pnpm** - Package manager

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (v8 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rohinish404/chatbot-flow-builder.git
cd chatbot-flow-builder
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
pnpm run preview
```

## Usage

1. **Adding Nodes**: Drag the "Message" node from the right panel onto the canvas
2. **Connecting Nodes**: Click and drag from the right handle (source) of one node to the left handle (target) of another node
3. **Editing Nodes**: Click on a node to open the settings panel and edit its message text
4. **Saving**: Click the "Save Changes" button to validate and save your flow

## Extensibility

This project is designed with extensibility in mind, making it easy to add new features and node types:

### Adding New Node Types

The architecture supports adding new node types with minimal effort:

1. **Define the node configuration** in `src/types/index.ts`:
```typescript
export const NODE_TYPES_CONFIG: NodeTypeConfig[] = [
  {
    type: 'textNode',
    label: 'Message',
    icon: '💬',
    defaultData: { text: 'test message' }
  },
  // Add your new node type here
  {
    type: 'imageNode',
    label: 'Image',
    icon: '🖼️',
    defaultData: { imageUrl: '', caption: '' }
  }
];
```

2. **Create the node component** in `src/components/`:
```typescript
// ImageNode.tsx
function ImageNode({ data, selected }: NodeProps<ImageNodeType>) {
  return (
    <div className="...">
      {/* Your custom node UI */}
    </div>
  );
}
```

3. **Register the component** in `FlowBuilder.tsx`:
```typescript
const nodeTypes: NodeTypes = {
  textNode: TextNode,
  imageNode: ImageNode  // Add here
};
```

That's it! The new node type will automatically appear in the Nodes Panel and be fully functional.

### Other Extensible Features

- **Custom Validations**: Modify the `handleSave` function in `FlowBuilder.tsx` to add custom validation rules
- **Different Handle Configurations**: Adjust handle positions and constraints in individual node components
- **Styling**: Easily customize appearance using Tailwind CSS utility classes
- **Settings Panels**: Create custom settings panels for different node types by extending the conditional rendering logic
- **Export/Import**: Add flow serialization by utilizing the `nodes` and `edges` state
- **Backend Integration**: Connect to APIs by modifying the save handler to send data to your backend

## Project Structure

```
src/
├── components/
│   ├── FlowBuilder.tsx    # Main flow builder component
│   ├── TextNode.tsx        # Custom message node component
│   ├── NodesPanel.tsx      # Draggable nodes panel
│   └── SettingsPanel.tsx   # Node editing panel
├── types/
│   └── index.ts            # TypeScript type definitions
├── App.tsx                 # Root application component
├── App.css                 # Additional styles
├── index.css               # Global styles
└── main.tsx                # Application entry point
```
