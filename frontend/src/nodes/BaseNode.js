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
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '10px',
    boxSizing: 'border-box',
    boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
    fontSize: '13px'
  }}
    >
      {/* INPUT HANDLES */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`
          }}
        />
      ))}

      <div   
      style={{
    fontWeight: 600,
    marginBottom: 8,
    fontSize: '14px',
    color: '#111827'
  }}>
        {title}
      </div>

      <div>{children}</div>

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