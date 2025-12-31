import { BaseNode } from './BaseNode';

export const BooleanNode = ({ id }) => {
  return (
    <BaseNode
      title="Boolean"
      inputs={[
        { id: `${id}-condition` }
      ]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <span>Conditional branching</span>
    </BaseNode>
  );
};