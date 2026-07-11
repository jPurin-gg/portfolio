export function ArchitectureDiagram({ title, nodes }: { title: string; nodes: string[] }) {
  return (
    <figure className="architecture">
      <figcaption>{title}</figcaption>
      <ol aria-label={title}>
        {nodes.map((node, index) => (
          <li key={`${node}-${index}`}>
            <span>{node}</span>
            {index < nodes.length - 1 ? <i aria-hidden="true">↓</i> : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
