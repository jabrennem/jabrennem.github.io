export default function AgentLoop() {
  return (
    <figure className="agent-loop">
      <svg viewBox="0 0 390 224" role="img" aria-label="A question enters the local model. A tool request runs a C++ handler whose result returns to the model. A final reply goes to the terminal." style={{ display: 'block', width: '100%' }}>
        <defs>
          <marker id="agents-sdk-cpp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        <g fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#agents-sdk-cpp-arrow)">
          <path d="M92 46v40" />
          <path d="M163 100h70" />
          <path d="M312 136v22H92v-20" />
          <path d="M58 136v44" />
        </g>
        {[[16, 10, 'Question'], [16, 88, 'Local model'], [236, 88, 'C++ tool'], [16, 182, 'Terminal reply']].map(([x, y, label]) => (
          <g key={label}>
            <rect x={x} y={y} width="146" height={label === 'Local model' || label === 'C++ tool' ? 48 : 36} rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x={x + 73} y={y + (y === 88 ? 29 : 23)} textAnchor="middle" fill="var(--text)" fontSize="15">{label}</text>
          </g>
        ))}
        <g fill="var(--muted)" fontSize="12">
          <text x="174" y="92">request</text>
          <text x="183" y="152">result</text>
        </g>
      </svg>
    </figure>
  );
}
