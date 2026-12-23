import { useId } from 'react';

function Node({ x, y, width = 340, height = 54, title, detail }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="8" fill="var(--surface-soft)" stroke="var(--border)" />
      <text x={x + width / 2} y={y + 22} textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="600">{title}</text>
      <text x={x + width / 2} y={y + 40} textAnchor="middle" fill="var(--muted)" fontSize="12">{detail}</text>
    </g>
  );
}

function Diagram({ height, label, caption, children }) {
  const marker = useId();
  return (
    <figure className="agent-loop" style={{ maxWidth: 540, marginInline: 'auto' }}>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={label} style={{ width: '100%', display: 'block' }}>
        <defs>
          <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        {children(marker)}
      </svg>
      <figcaption style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{caption}</figcaption>
    </figure>
  );
}

function Arrow({ path, marker }) {
  return <path d={path} fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd={`url(#${marker})`} />;
}

function Flow({ steps, label, caption }) {
  return (
    <Diagram height={steps.length * 78 - 8} label={label} caption={caption}>
      {(marker) => steps.map(([title, detail], i) => (
        <g key={title}>
          {i > 0 && <Arrow path={`M200 ${i * 78 - 16}V${i * 78 + 8}`} marker={marker} />}
          <Node x={30} y={i * 78 + 8} title={title} detail={detail} />
        </g>
      ))}
    </Diagram>
  );
}

export function AwsArchitecture() {
  return (
    <Diagram height={380}
      label="The workstation hosts Claude Code or Codex and discovers plugins with local tools. The SigV4 MCP proxy signs requests to AgentCore Gateway in AWS. The gateway invokes library or retrieval Lambda tools. Library uses S3 and DynamoDB; retrieval uses Bedrock, S3 Vectors, S3 and DynamoDB. A separate S3 event pipeline runs ingestion."
      caption="The agent stays on the client side. Gateway exposes two Lambda targets; ingestion runs separately.">
      {(marker) => (
        <>
          <rect x="4" y="4" width="392" height="145" rx="10" fill="none" stroke="var(--border)" strokeDasharray="5 4" />
          <Node x={30} y={12} title="Claude Code / Codex" detail="Host discovery and answer generation" />
          <Arrow path="M200 66V85" marker={marker} />
          <Node x={30} y={85} title="AWS SigV4 MCP proxy" detail="Existing AWS credentials" />
          <Arrow path="M194 139V180" marker={marker} />
          <Arrow path="M206 180V139" marker={marker} />
          <text x="216" y="164" fill="var(--muted)" fontSize="12">Remote MCP</text>
          <rect x="4" y="174" width="392" height="200" rx="10" fill="none" stroke="var(--border)" strokeDasharray="5 4" />
          <Node x={30} y={184} title="AgentCore Gateway" detail="AWS / IAM authorization" />
          <Arrow path="M100 238V262" marker={marker} />
          <Arrow path="M300 238V262" marker={marker} />
          <Node x={12} y={264} width={172} title="Library Lambda" detail="Inventory and uploads" />
          <Node x={216} y={264} width={172} title="Retrieval Lambda" detail="Search and source lookup" />
          <text x="98" y="338" textAnchor="middle" fill="var(--muted)" fontSize="13">DynamoDB · S3</text>
          <text x="302" y="338" textAnchor="middle" fill="var(--muted)" fontSize="13">Bedrock · S3 Vectors</text>
          <text x="302" y="356" textAnchor="middle" fill="var(--muted)" fontSize="13">DynamoDB · S3</text>
          <text x="98" y="356" textAnchor="middle" fill="var(--muted)" fontSize="13">Presigned POST</text>
        </>
      )}
    </Diagram>
  );
}

export function UploadFlow() {
  return <Flow label="The host approves a file and receives a presigned form. The host uploads directly to private S3. EventBridge routes an object change to SQS, which invokes the ingestion worker. The worker extracts text into S3, embeds with Bedrock and writes S3 Vectors, then publishes the active snapshot to DynamoDB. Delivery and processing failures have separate dead-letter queues."
    caption="S3 is the upload boundary; EventBridge and SQS decouple ingestion from the MCP request. Failed delivery or repeated processing goes to a dead-letter queue."
    steps={[
      ['Host + library tool', 'Approve a file and request signed POST'],
      ['Private S3 bucket', 'Host uploads the manual directly'],
      ['EventBridge', 'Object change event'],
      ['SQS', 'Buffer work and retry failed events'],
      ['Ingestion Lambda', 'Parse pages and create chunks'],
      ['S3 · Bedrock · S3 Vectors', 'Persist text, embed and index'],
      ['DynamoDB', 'Publish active snapshot after writes'],
    ]} />;
}

export function RetrievalFlow() {
  return <Flow label="The host sends a search through Gateway to the retrieval Lambda. Bedrock embeds the query. S3 Vectors filters and finds candidates. DynamoDB and S3 are consulted for the current snapshot and passage. An optional Bedrock reranker orders candidates before bounded evidence returns to the host."
    caption="AWS supplies the retrieval infrastructure. The MCP host remains responsible for generating a grounded answer."
    steps={[
      ['Gateway → retrieval Lambda', 'Question, plugin and version filters'],
      ['Bedrock Titan', 'Query embedding'],
      ['S3 Vectors', 'Filter and rank candidate vectors'],
      ['DynamoDB + S3', 'Verify active snapshot and fetch text'],
      ['Optional Bedrock Rerank', 'Reorder retrieved passages'],
      ['MCP host', 'Bounded evidence and citations'],
    ]} />;
}
