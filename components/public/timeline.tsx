import type { TimelineItem } from "@/lib/wedding/types";

function hasValue(value: string): boolean {
  return value.trim().length > 0;
}

export function Timeline({
  items,
  title = "Cronograma",
}: {
  items: TimelineItem[];
  title?: string;
}) {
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
      <div className="public-section__head">
        <h2>{title}</h2>
      </div>
      <ol className="timeline-cards">
        {visible.map((item) => (
          <li key={item.id} className="timeline-card">
            <div className="timeline-card__time">
              {item.startsAt ? (
                <>
                  <span>{item.startsAt}</span>
                  {item.endsAt ? <small>{item.endsAt}</small> : null}
                </>
              ) : (
                <span>—</span>
              )}
            </div>
            <div className="timeline-card__body">
              <strong>{item.title}</strong>
              {hasValue(item.location) && <p>{item.location}</p>}
              {hasValue(item.responsible) && <p>Responsável: {item.responsible}</p>}
              {hasValue(item.description) && <p>{item.description}</p>}
              {hasValue(item.notes) && <p className="public-note">{item.notes}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
