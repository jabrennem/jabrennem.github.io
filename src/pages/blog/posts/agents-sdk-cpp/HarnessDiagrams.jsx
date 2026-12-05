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

function FlowNode({ x, y, width, height = 40, label, className, children }) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={width} height={height} rx="6" fill="var(--surface)" stroke="var(--border)" />
      <text x={x + width / 2} y={y + height / 2 + 5} fill="var(--text)" textAnchor="middle">{label}</text>
      {children}
    </g>
  );
}

function ToolFlow({ title, counts, description, arrows, children }) {
  return (
    <FlowDiagram
      title={<>{title}<span className="tool-flow-counts">{counts}</span></>}
      description={description}
      height={250}
      arrows={arrows}
    >
      {children}
      <FlowNode x={62} y={212} width={276} height={34} className="tool-flow-model" label="Model answers" />
    </FlowDiagram>
  );
}

export function ToolCallTradeoffs() {
  return (
    <figure className="tool-call-tradeoffs">
      <div className="harness-diagrams" role="region" aria-label="Tool-call comparison panels" tabIndex={0}>
        <ToolFlow
          title="Sequential calls in one iteration"
          counts="2 tool calls · 2 model passes"
          description="The model requests both tools in one pass. The harness runs one after the other, then returns both results to the model."
          arrows={['M200 38V71', 'M200 107V141', 'M200 177V210']}
        >
          <FlowNode x={62} y={4} width={276} height={34} className="tool-flow-model" label="Model requests both tools" />
          <FlowNode x={110} y={73} width={180} height={34} label="Tool A" />
          <FlowNode x={110} y={143} width={180} height={34} label="Tool B" />
        </ToolFlow>

        <ToolFlow
          title="One call per iteration"
          counts="2 tool calls · 3 model passes"
          description="The model requests Tool A, sees its result, and decides how to call Tool B in a separate pass. A third model pass produces the answer."
          arrows={['M200 38V54', 'M200 90V106', 'M200 142V158', 'M200 194V210']}
        >
          <FlowNode x={62} y={4} width={276} height={34} className="tool-flow-model" label="Model requests Tool A" />
          <FlowNode x={110} y={56} width={180} height={34} label="Tool A" />
          <FlowNode x={62} y={108} width={276} height={34} className="tool-flow-model" label="Model uses A’s result to request B" />
          <FlowNode x={110} y={160} width={180} height={34} label="Tool B" />
        </ToolFlow>

        <ToolFlow
          title="One combined tool"
          counts="1 tool call · 2 model passes"
          description="The model calls weather_forecast with fahrenheit set to true. The tool fetches the forecast in the requested unit and the model answers."
          arrows={['M200 38V96', 'M200 152V210']}
        >
          <FlowNode x={62} y={4} width={276} height={34} className="tool-flow-model" label="Model requests a forecast in °F" />
          <FlowNode x={52} y={98} width={296} height={54} className="tool-flow-forecast" label="weather_forecast(fahrenheit: true)" />
        </ToolFlow>
      </div>
      <figcaption>A separate iteration lets the model use the forecast result to request the conversion.</figcaption>
    </figure>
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
