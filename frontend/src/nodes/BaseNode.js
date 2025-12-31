import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  width = 200,
  height = 80,
  inputs = [],
  outputs = [],
  children
}) => {
  return (
    <div
      style={{
        width,
        minHeight: height,
        border: '1px solid black',
        padding: '8px',
        boxSizing: 'border-box'
      }}
    >
      {/* INPUT HANDLES */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
        />
      ))}

      <div style={{ fontWeight: 'bold', marginBottom: 6 }}>
        {title}
      </div>

      <div>
        {children}
      </div>

      {/* OUTPUT HANDLES */}
      {outputs.map((output) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
        />
      ))}
    </div>
  );
};