import type { TimelineItem } from "@/lib/wedding/types";

function hasValue(value: string): boolean {
  return value.trim().length > 0;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  const visible = items.filter(
    (item) =>
      hasValue(item.title) ||
      hasValue(item.startsAt) ||
      hasValue(item.description) ||
      hasValue(item.notes),
  );

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="public-section">
      <h2>Cronograma</h2>
      <ul className="timeline-list">
        {visible.map((item) => (
          <li key={item.id} className="timeline-item">
            <strong>{item.title}</strong>
            {(item.startsAt || item.endsAt) && (
              <p>
                {item.startsAt}
                {item.endsAt ? ` — ${item.endsAt}` : ""}
              </p>
            )}
            {hasValue(item.location) && <p>{item.location}</p>}
            {hasValue(item.responsible) && <p>Responsável: {item.responsible}</p>}
            {hasValue(item.description) && <p>{item.description}</p>}
            {hasValue(item.notes) && <p className="public-note">{item.notes}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
