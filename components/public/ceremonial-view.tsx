import { CEREMONIAL_SECTIONS } from "@/lib/wedding/ceremonial-fields";
import type { CeremonialProfile, TimelineItem } from "@/lib/wedding/types";

export function CeremonialView({
  profile,
  timeline,
}: {
  profile: CeremonialProfile;
  timeline: TimelineItem[];
}) {
  return (
    <div className="ceremonial-view">
      {(profile.locations || profile.familyNotes) && (
        <section className="public-section card card--soft">
          <div className="public-section__head">
            <h2>Locais e família</h2>
          </div>
          {profile.locations && (
            <div className="info-block">
              <h3>Locais</h3>
              <p>{profile.locations}</p>
            </div>
          )}
          {profile.familyNotes && (
            <div className="info-block">
              <h3>Relações familiares</h3>
              <p>{profile.familyNotes}</p>
            </div>
          )}
        </section>
      )}

      {profile.procession.length > 0 && (
        <section className="public-section card card--soft">
          <div className="public-section__head">
            <h2>Cortejo</h2>
          </div>
          <ul className="procession-grid">
            {profile.procession.map((member) => (
              <li key={member.id} className="procession-card">
                <strong>{member.name}</strong>
                <span>{member.group}</span>
                <p>
                  {[member.relationship, member.phone, member.signsAtAltar ? "Assina no altar" : ""]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {Object.entries(CEREMONIAL_SECTIONS).map(([sectionKey, section]) => {
        const answers = profile[sectionKey as keyof CeremonialProfile] as Record<string, string>;
        const filled = section.fields.filter((field) => answers[field.key]?.trim());

        if (filled.length === 0) return null;

        return (
          <section key={sectionKey} className="public-section card card--soft">
            <div className="public-section__head">
              <h2>{section.title}</h2>
            </div>
            <dl className="qa-list">
              {filled.map((field) => (
                <div key={field.key} className="qa-item">
                  <dt>{field.label}</dt>
                  <dd>{answers[field.key]}</dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}

      {profile.protocolPhotos.length > 0 && (
        <section className="public-section card card--soft">
          <div className="public-section__head">
            <h2>Fotos protocolares</h2>
          </div>
          <ul className="tag-list">
            {profile.protocolPhotos.map((photo) => (
              <li key={photo}>{photo}</li>
            ))}
          </ul>
        </section>
      )}

      {timeline.length > 0 && (
        <section className="public-section card card--soft">
          <div className="public-section__head">
            <h2>Cronograma completo</h2>
          </div>
          <ol className="timeline-cards timeline-cards--compact">
            {timeline.map((item) => (
              <li key={item.id} className="timeline-card timeline-card--compact">
                <div className="timeline-card__time">
                  <span>{item.startsAt || "—"}</span>
                </div>
                <div className="timeline-card__body">
                  <strong>{item.title}</strong>
                  {item.location && <p>{item.location}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
