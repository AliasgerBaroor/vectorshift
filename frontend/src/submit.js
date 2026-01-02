// submit.js
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nodes: nodes.map((n) => ({ id: n.id })),
          edges: edges.map((e) => ({
            source: e.source,
            target: e.target
          }))
        })
      });

      const data = await response.json();

      alert(
        `Pipeline Summary:\n\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`
      );
    } catch (err) {
      alert('Failed to submit pipeline');
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
     <button
  onClick={handleSubmit}
  onMouseOver={(e) => (e.target.style.background = '#1d4ed8')}
  onMouseOut={(e) => (e.target.style.background = '#2563eb')}
  style={{
    padding: '8px 16px',
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer'
  }}
>
  Submit
</button>

    </div>
  );
};
