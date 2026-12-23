import { useId } from 'react';
import agentcore from './icons/agentcore.svg';
import bedrock from './icons/bedrock.svg';
import lambda from './icons/lambda.svg';
import s3 from './icons/s3.svg';
import vectors from './icons/vectors.svg';
import dynamodb from './icons/dynamodb.svg';
import eventbridge from './icons/eventbridge.svg';
import sqs from './icons/sqs.svg';
import cloudwatch from './icons/cloudwatch.svg';
import iam from './icons/iam.svg';

const icons = { agentcore, bedrock, lambda, s3, vectors, dynamodb, eventbridge, sqs, cloudwatch, iam };

function Icon({ service, x, y, size = 40 }) {
  // AWS's S3 Vectors is a resource icon, not a square service icon.
  return <image href={icons[service]} x={x} y={y} width={size} height={size} />;
}

function Service({ service, x, y, title, detail, size = 44 }) {
  return (
    <g>
      <Icon service={service} x={x - size / 2} y={y} size={size} />
      <text x={x} y={y + size + 17} textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">{title}</text>
      {detail && <text x={x} y={y + size + 33} textAnchor="middle" fill="var(--muted)" fontSize="11.5">{detail}</text>}
    </g>
  );
}

function Label({ x, y, children, align = 'middle', color = 'var(--muted)', size = 12 }) {
  return <text x={x} y={y} textAnchor={align} fill={color} fontSize={size}>{children}</text>;
}

function Boundary({ x, y, width, height, title }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="9" fill="none" stroke="var(--border)" strokeDasharray="5 4" />
      {title && <text x={x + 10} y={y + 17} fill="var(--muted)" fontSize="11" fontWeight="600">{title}</text>}
    </g>
  );
}

function Arrow({ d, marker, dashed = false, color = 'var(--accent)' }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeDasharray={dashed ? '5 4' : undefined} markerEnd={`url(#${marker})`} />;
}

function Diagram({ height, label, caption, children }) {
  const marker = useId();
  return (
    <figure className="agent-loop aws-rag-figure" style={{ maxWidth: 620, marginInline: 'auto' }}>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={label} style={{ width: '100%', display: 'block' }}>
        <defs>
          <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10Z" fill="var(--accent)" />
          </marker>
        </defs>
        {children(marker)}
      </svg>
      <figcaption style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.5, marginTop: '0.55rem' }}>{caption}</figcaption>
    </figure>
  );
}

export function AwsArchitecture() {
  return (
    <Diagram height={439}
      label="A workstation hosts the MCP client and IAM-signing proxy. AgentCore Gateway invokes separate library and retrieval Lambda targets. The library uses DynamoDB and S3. Retrieval uses those stores plus Bedrock and S3 Vectors. A separate event-driven worker handles ingestion."
      caption={<>The AWS boundary exposes tools, not a second conversational agent. The library uses S3 and DynamoDB; retrieval also reads those stores. The ingestion worker is shown separately below. Service symbols are from the <a href="https://aws.amazon.com/architecture/icons/">AWS Architecture Icons</a> package.</>}>
      {(marker) => (
        <>
          <Boundary x={5} y={5} width={390} height={88} title="WORKSTATION" />
          <rect x="18" y="29" width="364" height="51" rx="6" fill="var(--surface-soft)" stroke="var(--border)" />
          <text x="30" y="49" fill="var(--text)" fontSize="15" fontWeight="600">Claude Code / Codex</text>
          <Label x={30} y={67} align="start">Discovery · reasoning · cited answers</Label>
          <Icon service="iam" x={312} y={35} size={38} />
          <Arrow d="M194 93V136" marker={marker} />
          <Arrow d="M206 136V93" marker={marker} />
          <Label x={217} y={117} align="start">MCP / SigV4</Label>
          <Boundary x={5} y={125} width={390} height={309} title="AWS CLOUD" />
          <Service service="agentcore" x={200} y={140} title="AgentCore Gateway" detail="IAM-authenticated MCP" />
          <Arrow d="M200 220H100V232" marker={marker} />
          <Arrow d="M200 220H300V232" marker={marker} />
          <Service service="lambda" x={100} y={236} title="Library Lambda" detail="Inventory · uploads" size={40} />
          <Service service="lambda" x={300} y={236} title="Retrieval Lambda" detail="Search · source lookup" size={40} />
          <path d="M100 314V329H50V341M100 329H150V341M300 314V329H250V341M300 329H350V341" stroke="var(--accent)" strokeWidth="1.6" fill="none" />
          <Service service="s3" x={50} y={341} title="S3" size={35} />
          <Service service="dynamodb" x={150} y={341} title="DynamoDB" size={35} />
          <Service service="bedrock" x={250} y={341} title="Bedrock" size={35} />
          <Service service="vectors" x={350} y={341} title="S3 Vectors" size={35} />
          <Label x={200} y={419}>Retrieval also reads S3 and DynamoDB.</Label>
        </>
      )}
    </Diagram>
  );
}

export function UploadSequence() {
  return (
    <Diagram height={333}
      label="Sequence: host requests a presigned form through the library Lambda, receives the form, sends approved bytes directly to S3, and gets the S3 version ID. Only control requests go through MCP."
      caption="MCP coordinates the operation. The manual travels directly from the workstation to S3.">
      {(marker) => (
        <>
          <rect x="13" y="18" width="90" height="51" rx="7" stroke="var(--border)" fill="var(--surface-soft)" />
          <text x="58" y="38" textAnchor="middle" fill="var(--accent)" fontSize="19" fontFamily="monospace">&gt;_</text>
          <text x="58" y="57" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">MCP host</text>
          <Service service="lambda" x={200} y={11} title="Library tool" size={43} />
          <Service service="s3" x={342} y={11} title="Private S3" size={43} />
          <path d="M58 76V321M200 76V321M342 76V321" stroke="var(--border)" strokeDasharray="4 4" fill="none" />
          <Label x={129} y={107} color="var(--text)">1. Request form</Label>
          <Arrow d="M58 117H200" marker={marker} />
          <Label x={129} y={157} color="var(--text)">2. Signed POST</Label>
          <Arrow d="M200 167H58" marker={marker} dashed />
          <rect x="25" y="195" width="350" height="59" rx="7" fill="var(--surface-soft)" stroke="var(--accent)" />
          <Label x={200} y={217} color="var(--text)" size={14}>3. POST approved PDF / HTML</Label>
          <Arrow d="M58 235H342" marker={marker} />
          <Label x={200} y={283} color="var(--text)">4. S3 object version ID</Label>
          <Arrow d="M342 293H58" marker={marker} dashed />
          <Label x={200} y={320}>Capture the version before checking status</Label>
        </>
      )}
    </Diagram>
  );
}

export function UploadFlow() {
  return (
    <Diagram height={436}
      label="S3 sends a change event through EventBridge to SQS. EventBridge delivery failures go to a dedicated dead-letter queue, and failed SQS processing goes to a different dead-letter queue. A Lambda worker parses and writes text, Bedrock embeddings and vectors, then updates the active snapshot in DynamoDB. CloudWatch alarms monitor both dead-letter queues."
      caption="Separate queues isolate failed delivery from failed processing. The ingestion worker controls when a snapshot becomes active.">
      {(marker) => (
        <>
          <Label x={200} y={13} color="var(--accent)" size={12}>UPLOAD EVENT</Label>
          <Service service="s3" x={50} y={25} title="Private S3" size={43} />
          <Service service="eventbridge" x={200} y={25} title="EventBridge" size={43} />
          <Service service="sqs" x={350} y={25} title="SQS" detail="Ingestion queue" size={43} />
          <Arrow d="M74 47H173" marker={marker} />
          <Arrow d="M225 47H324" marker={marker} />
          <Arrow d="M200 90V124H50V140" marker={marker} dashed />
          <Arrow d="M350 109V139" marker={marker} dashed />
          <Arrow d="M350 109V124H200V140" marker={marker} />
          <Label x={70} y={119}>Delivery failure</Label>
          <Label x={340} y={117} align="end">Retry limit</Label>
          <Service service="sqs" x={50} y={143} title="Delivery DLQ" size={39} />
          <Service service="lambda" x={200} y={143} title="Ingestion worker" detail="Parse · chunk" size={43} />
          <Service service="sqs" x={350} y={143} title="Worker DLQ" size={39} />
          <rect x="7" y="239" width="386" height="116" rx="8" fill="none" stroke="var(--accent)" />
          <Label x={200} y={256} color="var(--accent)">WORKER ORCHESTRATES WRITES</Label>
          <Arrow d="M200 225V236" marker={marker} />
          <Service service="s3" x={50} y={268} title="S3" detail="Text" size={36} />
          <Service service="bedrock" x={150} y={268} title="Bedrock" detail="Embed" size={36} />
          <Service service="vectors" x={250} y={268} title="S3 Vectors" detail="Index" size={36} />
          <Service service="dynamodb" x={350} y={268} title="DynamoDB" detail="Activate" size={36} />
          <Arrow d="M71 287H128" marker={marker} />
          <Arrow d="M171 287H228" marker={marker} />
          <Arrow d="M271 287H328" marker={marker} />
          <Icon service="cloudwatch" x={10} y={373} size={39} />
          <text x="60" y="388" fill="var(--text)" fontSize="13" fontWeight="600">CloudWatch</text>
          <Label x={60} y={405} align="start">Alarms on both dead-letter queues</Label>
          <Label x={60} y={423} align="start">Logs omit raw manual text by default</Label>
        </>
      )}
    </Diagram>
  );
}

export function StorageRoles() {
  const stores = [
    { service: 's3', title: 'Amazon S3', role: 'Original files and extracted text', example: 'manuals/…pdf   •   extracted/…json' },
    { service: 'vectors', title: 'Amazon S3 Vectors', role: 'Embeddings and searchable metadata', example: 'plugin, version, snapshot, chunk ID' },
    { service: 'dynamodb', title: 'Amazon DynamoDB', role: 'Inventory and ingestion state', example: 'status, source version, active snapshot' },
  ];
  return (
    <figure style={{ margin: '1.5rem 0' }} aria-label="Three different storage responsibilities">
      <div style={{ display: 'grid', gap: '0.65rem' }}>
        {stores.map(({ service, title, role, example }) => (
          <div key={service} style={{ display: 'grid', gridTemplateColumns: '48px minmax(0, 1fr)', alignItems: 'center', gap: '0.8rem', padding: '0.8rem', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface-soft)' }}>
            <img src={icons[service]} alt="" width="44" height="44" style={{ width: 44, height: 44, objectFit: 'contain' }} />
            <div>
              <strong style={{ color: 'var(--text)' }}>{title}</strong>
              <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{role}</div>
              <code style={{ display: 'block', overflowWrap: 'anywhere', color: 'var(--accent)', fontSize: '0.75rem', marginTop: '0.2rem' }}>{example}</code>
            </div>
          </div>
        ))}
      </div>
      <figcaption style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.55rem' }}>The data is related, but each store has a different job.</figcaption>
    </figure>
  );
}

export function RetrievalFlow() {
  const calls = [
    { service: 'bedrock', name: 'Titan Text Embeddings V2', note: 'Embed the query' },
    { service: 'vectors', name: 'S3 Vectors', note: 'Filter and rank candidates' },
    { service: 'dynamodb', name: 'DynamoDB', note: 'Check the active snapshot' },
    { service: 's3', name: 'S3', note: 'Fetch and verify source text' },
    { service: 'bedrock', name: 'Bedrock Rerank (optional)', note: 'Reorder surviving evidence' },
  ];
  return (
    <Diagram height={462}
      label="AgentCore sends a search to the retrieval Lambda. The Lambda orchestrates SDK calls to Titan, S3 Vectors, DynamoDB, S3 and optional Bedrock reranking, returning verified evidence to the MCP host."
      caption="All service calls are made by Python inside the retrieval Lambda, not by one AWS service invoking the next.">
      {(marker) => (
        <>
          <Service service="agentcore" x={55} y={11} title="Gateway" size={39} />
          <Arrow d="M55 73V104" marker={marker} />
          <Service service="lambda" x={55} y={110} title="Retrieval" detail="Lambda" size={44} />
          <path d="M80 133H108V358" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <path d="M108 133V47" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <Label x={110} y={11} align="start" color="var(--accent)">BOTO3 CALLS</Label>
          {calls.map(({ service, name, note }, i) => {
            const y = 22 + i * 75;
            return (
              <g key={name}>
                <Arrow d={`M108 ${y + 25}H132`} marker={marker} dashed={i === 4} />
                <rect x="136" y={y} width="258" height="58" rx="7" stroke="var(--border)" fill="var(--surface-soft)" />
                <Icon service={service} x={146} y={y + 9} size={36} />
                <text x="190" y={y + 24} fill="var(--text)" fontSize="12.5" fontWeight="600">{name}</text>
                <Label x={190} y={y + 42} align="start" size={11.5}>{note}</Label>
              </g>
            );
          })}
          <Arrow d="M55 188V408H75" marker={marker} />
          <rect x="80" y="389" width="314" height="61" rx="7" stroke="var(--accent)" fill="var(--surface-soft)" />
          <text x="95" y="412" fill="var(--text)" fontSize="14" fontWeight="600">Return to MCP host</text>
          <Label x={95} y={432} align="start">Bounded evidence · scores · citations</Label>
        </>
      )}
    </Diagram>
  );
}

export function ScalingDiagram() {
  return (
    <Diagram height={183}
      label="Conceptual example of burst ingestion: five queued manual events feed two concurrent Lambda workers, with the remaining jobs waiting in SQS. This is a configuration illustration, not a load test."
      caption="Illustration of the current two-worker concurrency cap. Excess work can sit in the queue; this is not a measured scaling result.">
      {(marker) => (
        <>
          <Label x={10} y={15} align="start" color="var(--accent)">BURST OF UPLOADS</Label>
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i}>
              <rect x={12 + i * 26} y="34" width="19" height="23" rx="3" stroke="var(--border)" fill="var(--surface-soft)" />
              <path d={`M${16+i*26} 41h11m-11 5h11m-11 5h8`} stroke="var(--muted)" />
            </g>
          ))}
          <Arrow d="M144 45H170" marker={marker} />
          <Service service="sqs" x={200} y={24} title="SQS buffer" size={48} />
          <Arrow d="M228 48H258V41H285" marker={marker} />
          <Arrow d="M258 48V117H285" marker={marker} />
          <Service service="lambda" x={330} y={20} title="Worker 1" size={38} />
          <Service service="lambda" x={330} y={96} title="Worker 2" size={38} />
          <Label x={12} y={131} align="start">5 example events</Label>
          <Label x={12} y={148} align="start">2 concurrent workers</Label>
          <Label x={12} y={165} align="start">3 can wait in queue</Label>
        </>
      )}
    </Diagram>
  );
}

export function ExperimentPlan() {
  return (
    <figure aria-label="Next experiments: observe ingestion, inspect ranked evidence, and compare measured cost and latency" style={{ margin: '1.5rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem', textAlign: 'center' }}>
        {[
          ['cloudwatch', '1. Observe', 'Upload to active'],
          ['vectors', '2. Evaluate', 'Evidence and citations'],
          ['bedrock', '3. Compare', 'Latency and cost'],
        ].map(([service, title, detail]) => (
          <div key={title} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: '0.65rem 0.3rem', background: 'var(--surface-soft)' }}>
            <img src={icons[service]} alt="" width="40" height="40" style={{ width: 40, height: 40 }} />
            <strong style={{ display: 'block', fontSize: '0.9rem' }}>{title}</strong>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{detail}</div>
          </div>
        ))}
      </div>
      <figcaption style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.55rem' }}>The next tests connect the architecture to observable behavior.</figcaption>
    </figure>
  );
}
