// inputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
  title="Input"
  outputs={[{ id: `${id}-value` }]}
>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span>Name</span>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </label>

    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span>Type</span>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="Text">Text</option>
        <option value="File">File</option>
      </select>
    </label>
  </div>
</BaseNode>
  );
};