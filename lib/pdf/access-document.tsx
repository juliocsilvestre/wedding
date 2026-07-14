import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import type { AccessProjection } from "@/lib/access/types";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
    color: "#34352f",
    backgroundColor: "#f8f1e5",
  },
  title: {
    fontSize: 22,
    color: "#747b57",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    marginBottom: 16,
    color: "#747b57",
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 700,
    marginBottom: 6,
    color: "#747b57",
  },
  row: {
    marginBottom: 4,
  },
});

const ROLE_LABELS: Record<AccessProjection["role"], string> = {
  ceremonial: "Cerimonialista",
  churchBand: "Banda da Igreja",
  dj: "DJ da Casa",
  band1: "1ª Banda",
  band2: "2ª Banda",
};

export function AccessDocument({
  projection,
  generatedAt,
}: {
  projection: AccessProjection;
  generatedAt: Date;
}) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{projection.couple.names}</Text>
        <Text style={styles.subtitle}>
          {ROLE_LABELS[projection.role]} ·{" "}
          {new Date(projection.couple.weddingDate).toLocaleDateString("pt-BR")} · Gerado em{" "}
          {generatedAt.toLocaleString("pt-BR")}
        </Text>

        {projection.timeline.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cronograma</Text>
            {projection.timeline.map((item) => (
              <Text key={item.id} style={styles.row}>
                {item.startsAt}
                {item.endsAt ? `-${item.endsAt}` : ""} · {item.title} · {item.location}
              </Text>
            ))}
          </View>
        )}

        {projection.church && projection.church.music.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Músicas da igreja</Text>
            {projection.church.music.map((music) => (
              <Text key={music.id} style={styles.row}>
                {music.moment}: {music.title}
                {music.artist ? ` — ${music.artist}` : ""}
              </Text>
            ))}
          </View>
        )}

        {projection.vendor && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{projection.vendor.name}</Text>
              {projection.vendor.instructions ? (
                <Text style={styles.row}>{projection.vendor.instructions}</Text>
              ) : null}
            </View>
            {projection.vendor.music.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Repertório</Text>
                {projection.vendor.music.map((music) => (
                  <Text key={music.id} style={styles.row}>
                    {music.moment}: {music.title}
                    {music.artist ? ` — ${music.artist}` : ""}
                  </Text>
                ))}
              </View>
            )}
          </>
        )}

        {projection.ceremonial && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Central do Cerimonial</Text>
            {projection.ceremonial.locations ? (
              <Text style={styles.row}>Locais: {projection.ceremonial.locations}</Text>
            ) : null}
            {projection.ceremonial.procession.map((member) => (
              <Text key={member.id} style={styles.row}>
                {member.name} — {member.group}
                {member.phone ? ` · ${member.phone}` : ""}
              </Text>
            ))}
          </View>
        )}

        {projection.contacts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contatos</Text>
            {projection.contacts.map((contact) => (
              <Text key={contact.id} style={styles.row}>
                {contact.role}: {contact.name}
                {contact.phone ? ` · ${contact.phone}` : ""}
              </Text>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
