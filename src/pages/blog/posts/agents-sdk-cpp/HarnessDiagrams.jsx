import { useId } from 'react';

function FlowDiagram({ title, description, height, arrows, children }) {
  const arrowId = useId();

  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={description}>
        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        <g fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#${arrowId})`}>
          {arrows.map((path) => <path key={path} d={path} />)}
        </g>
        {children}
      </svg>
    </figure>
  );
}

function FlowNode({ x, y, width, height = 40, label, children }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="6" fill="var(--surface)" stroke="var(--border)" />
      <text x={x + width / 2} y={y + 25} fill="var(--text)" textAnchor="middle">{label}</text>
      {children}
    </g>
  );
}

export default function HarnessDiagrams() {
  return (
    <div className="harness-diagrams">
      <FlowDiagram
        title="Single model call"
        description="The user sends a prompt to the LLM, and the LLM sends an answer back to the same user."
        height={125}
        arrows={['M80 95H127', 'M270 95H318', 'M355 75V27H45V73']}
      >
        <FlowNode x={10} y={75} width={70} label="User" />
        <FlowNode x={129} y={75} width={141} label="Prompt" />
        <FlowNode x={320} y={75} width={70} label="LLM" />
        <text x="200" y="18" textAnchor="middle" className="harness-diagram-label">Answer</text>
      </FlowDiagram>

      <FlowDiagram
        title="Agent loop"
        description="The user sends a request. The LLM gets context with steering, conversation, tools, and tool results. A tool request adds its result to the context, and the final answer goes back to the user."
        height={222}
        arrows={['M80 95H113', 'M279 95H304', 'M348 75V27H45V73', 'M313 115V168', 'M275 191H197V138']}
      >
        <FlowNode x={10} y={75} width={70} label="User" />
        <FlowNode x={115} y={54} width={164} height={82} label="Context">
          <text x="197" y="101" textAnchor="middle" className="harness-diagram-label">steering, conversation,</text>
          <text x="197" y="119" textAnchor="middle" className="harness-diagram-label">tools, tool results</text>
        </FlowNode>
        <FlowNode x={306} y={75} width={84} label="LLM" />
        <FlowNode x={275} y={170} width={115} label="Run tool" />
        <text x="200" y="18" textAnchor="middle" className="harness-diagram-label">Final answer</text>
        <text x="321" y="148" className="harness-diagram-label">Tool request</text>
        <text x="205" y="183" className="harness-diagram-label">Tool result</text>
      </FlowDiagram>
    </div>
  );
}
