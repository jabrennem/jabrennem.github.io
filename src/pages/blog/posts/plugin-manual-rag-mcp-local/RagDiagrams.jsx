import { useId } from 'react';

function Node({ x, y, width = 330, title, detail }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="54" rx="8" fill="var(--surface-soft)" stroke="var(--border)" />
      <text x={x + width / 2} y={y + 22} textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="600">{title}</text>
      <text x={x + width / 2} y={y + 40} textAnchor="middle" fill="var(--muted)" fontSize="12">{detail}</text>
    </g>
  );
}

function Diagram({ height, label, caption, children }) {
  const arrow = useId();
  return (
    <figure className="agent-loop" style={{ maxWidth: 540, marginInline: 'auto' }}>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={label} style={{ width: '100%', display: 'block' }}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        {children(arrow)}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Arrow({ path, marker }) {
  return <path d={path} fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd={`url(#${marker})`} />;
}

export function ArchitectureDiagram() {
  return (
    <Diagram height={278}
      label="Claude Code or Codex exchanges requests and evidence over stdio with a Python MCP server. On the workstation, the server uses SQLite for the inventory, FastEmbed on the CPU for embeddings, and LanceDB for the vector index."
      caption="The MCP host handles generation; inventory, embedding and retrieval run locally.">
      {(arrow) => (
        <>
          <Node x={35} y={8} title="Claude Code / Codex" detail="Agent reasoning and generation" />
          <Arrow path="M195 62V108" marker={arrow} />
          <Arrow path="M205 108V62" marker={arrow} />
          <text x="217" y="88" fill="var(--muted)" fontSize="13">MCP (stdio)</text>
          <rect x="4" y="100" width="392" height="174" rx="10" fill="none" stroke="var(--border)" strokeDasharray="5 4" />
          <Node x={35} y={110} title="Python MCP server" detail="Plugin and manual tools" />
          <Arrow path="M100 164V178H66V214" marker={arrow} />
          <Arrow path="M200 164V214" marker={arrow} />
          <Arrow path="M300 164V178H334V214" marker={arrow} />
          <Node x={10} y={214} width={112} title="SQLite" detail="Inventory" />
          <Node x={144} y={214} width={112} title="FastEmbed" detail="CPU model" />
          <Node x={278} y={214} width={112} title="LanceDB" detail="Vector index" />
        </>
      )}
    </Diagram>
  );
}

function Flow({ steps, label, caption }) {
  return (
    <Diagram height={steps.length * 78 - 8} label={label} caption={caption}>
      {(arrow) => steps.map(([title, detail], i) => (
        <g key={title}>
          {i > 0 && <Arrow path={`M200 ${i * 78 - 16}V${i * 78 + 8}`} marker={arrow} />}
          <Node x={35} y={i * 78 + 8} title={title} detail={detail} />
        </g>
      ))}
    </Diagram>
  );
}

export function IngestionDiagram() {
  return <Flow label="Ingestion pipeline: approve a PDF or HTML file, extract pages or sections, split into chunks, embed each chunk, and store vectors with text and metadata in LanceDB."
    caption="Ingestion preserves the information needed to cite each passage."
    steps={[
      ['Approved manual', 'PDF or static HTML'],
      ['Extract text', 'Preserve pages or section headings'],
      ['Chunk', '180 words with 24 words of overlap'],
      ['Embed', 'FastEmbed / BGE Small'],
      ['LanceDB', 'Vector, passage and source metadata'],
    ]} />;
}

export function RetrievalDiagram() {
  return <Flow label="Query pipeline: embed the question with the same model, filter by plugin and optional version, rank by cosine distance, return passages with source metadata, and let the host model write a cited answer."
    caption="Retrieval returns evidence to the host, which writes the answer."
    steps={[
      ['Question', 'What is the maximum lookahead?'],
      ['Embed query', 'Same model as the indexed chunks'],
      ['Filter and rank', 'Plugin/version filters and cosine distance'],
      ['Return evidence', 'Top passages and source metadata'],
      ['Host agent', 'Answer with citations or acknowledge gaps'],
    ]} />;
}
