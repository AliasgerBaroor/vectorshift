import { BaseNode } from './BaseNode';

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      title="Logger"
      inputs={[
        { id: `${id}-input` }
      ]}
    >
      <span>Logs pipeline data</span>
    </BaseNode>
  );
};