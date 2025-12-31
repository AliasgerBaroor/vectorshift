import { BaseNode } from './BaseNode';

export const APIInputNode = ({ id }) => {
  return (
    <BaseNode
      title="API Input"
      outputs={[
        { id: `${id}-response` }
      ]}
    >
      <span>Fetches external data</span>
    </BaseNode>
  );
};