// outputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
  title="Output"
  inputs={[{ id: `${id}-value` }]}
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
        <option value="File">Image</option>
      </select>
    </label>
  </div>
</BaseNode>
  );
};