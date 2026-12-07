import { FlowDiagram } from './HarnessDiagrams';

function Node({ x, y, width, height, lines, className }) {
  const lineHeight = 17;
  const firstLineY = y + height / 2 - ((lines.length - 1) * lineHeight) / 2 + 5;

  return (
    <g className={className}>
      <rect x={x} y={y} width={width} height={height} rx="6" fill="var(--surface)" stroke="var(--border)" />
      {lines.map((line, index) => (
        <text key={line} x={x + width / 2} y={firstLineY + index * lineHeight} fill="var(--text)" textAnchor="middle">
          {line}
        </text>
      ))}
    </g>
  );
}

export default function MemoryModeDiagram() {
  return (
    <div className="harness-diagrams">
      <FlowDiagram
        title="How memory fits into the default agent loop"
        description="The SDK loads saved preferences from the Markdown store and includes memory tools alongside the forecast tool in the model prompt. The model can answer or request a tool. The harness runs the tool, uses the store for memory calls, and returns the result to the prompt."
        height={300}
        arrows={[
          'M142 44V70', 'M268 103H246', 'M142 135V161', 'M244 181H266',
          'M142 199V225', 'M244 256H394V119H385', 'M40 256H12V118H38',
        ]}
      >
        <Node x={40} y={8} width={204} height={36} lines={['User message']} />
        <Node x={40} y={72} width={204} height={63} lines={['Model prompt', 'Saved preferences', 'Forecast + memory tools']} />
        <Node x={268} y={72} width={115} height={63} lines={['Local Markdown', 'store']} />
        <Node x={40} y={163} width={204} height={36} lines={['Model']} className="tool-flow-model" />
        <Node x={268} y={163} width={115} height={36} lines={['Final answer']} />
        <Node x={40} y={227} width={204} height={57} lines={['Harness runs requested tool']} />
        <text x="264" y="247" className="harness-diagram-label">Memory tool</text>
        <text x="23" y="188" className="harness-diagram-label" textAnchor="middle" transform="rotate(-90 23 188)">Tool result</text>
      </FlowDiagram>
    </div>
  );
}
