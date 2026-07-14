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
      <section className="public-section">
        <h2>Central do Cerimonial</h2>
        {profile.locations && (
          <div>
            <h3>Locais</h3>
            <p>{profile.locations}</p>
          </div>
        )}
        {profile.familyNotes && (
          <div>
            <h3>Relações familiares</h3>
            <p>{profile.familyNotes}</p>
          </div>
        )}
      </section>

      {profile.procession.length > 0 && (
        <section className="public-section">
          <h3>Cortejo e família</h3>
          <ul>
            {profile.procession.map((member) => (
              <li key={member.id}>
                <strong>{member.name}</strong> — {member.group}
                {member.relationship ? ` (${member.relationship})` : ""}
                {member.phone ? ` · ${member.phone}` : ""}
                {member.signsAtAltar ? " · Assina no altar" : ""}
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
          <section key={sectionKey} className="public-section">
            <h3>{section.title}</h3>
            <ul>
              {filled.map((field) => (
                <li key={field.key}>
                  <strong>{field.label}</strong>
                  <p>{answers[field.key]}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {profile.protocolPhotos.length > 0 && (
        <section className="public-section">
          <h3>Fotos protocolares</h3>
          <ul>
            {profile.protocolPhotos.map((photo) => (
              <li key={photo}>{photo}</li>
            ))}
          </ul>
        </section>
      )}

      {timeline.length > 0 && (
        <section className="public-section">
          <h3>Cronograma completo do dia</h3>
          <ul>
            {timeline.map((item) => (
              <li key={item.id}>
                {item.startsAt} — {item.title} ({item.location})
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
