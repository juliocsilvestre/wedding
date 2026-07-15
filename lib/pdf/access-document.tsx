import { Document, Page, View } from "@react-pdf/renderer";

import type { AccessProjection } from "@/lib/access/types";
import { formatWeddingDate, PdfFooter, PdfHeader } from "@/lib/pdf/components";
import {
  CeremonialSection,
  ChurchSection,
  ContactsSection,
  CoupleOverview,
  TimelineSection,
  VendorSection,
} from "@/lib/pdf/sections";
import { pdfStyles as s } from "@/lib/pdf/theme";

const ROLE_LABELS: Record<AccessProjection["role"], string> = {
  ceremonial: "Cerimonialista",
  churchBand: "Banda da Igreja",
  dj: "DJ",
  band1: "Banda",
  band2: "Banda",
};

function getDocumentBadge(projection: AccessProjection) {
  if (projection.vendor?.name) return projection.vendor.name;
  if (projection.role === "ceremonial") return "Cerimonial";
  return ROLE_LABELS[projection.role];
}

function getDocumentEyebrow(projection: AccessProjection) {
  if (projection.ceremonial) return "Central do Cerimonial";
  if (projection.vendor) return "Briefing da equipe";
  if (projection.contacts.length > 0 && projection.timeline.length === 0) return "Contatos";
  return "Cronograma operacional";
}

export function AccessDocument({
  projection,
  generatedAt,
}: {
  projection: AccessProjection;
  generatedAt: Date;
}) {
  const isCeremonial = Boolean(projection.ceremonial);
  const isChurchBand = projection.role === "churchBand";
  const isVendor =
    projection.vendor && projection.role !== "churchBand" && projection.role !== "ceremonial";
  const isContactsOnly =
    projection.contacts.length > 0 &&
    projection.timeline.length === 0 &&
    !projection.ceremonial &&
    !projection.vendor &&
    !projection.church;
  const isTimelineOnly =
    projection.timeline.length > 0 &&
    !projection.ceremonial &&
    !projection.vendor &&
    !projection.church &&
    projection.contacts.length === 0;

  return (
    <Document
      title={`${projection.couple.names} — ${getDocumentBadge(projection)}`}
      author="Thaiany & Julio"
      subject="Briefing operacional do casamento"
    >
      <Page size="A4" style={s.page} wrap>
        <PdfHeader
          eyebrow={getDocumentEyebrow(projection)}
          title={projection.couple.names}
          meta={formatWeddingDate(projection.couple.weddingDate)}
          badge={getDocumentBadge(projection)}
        />
        <PdfFooter generatedAt={generatedAt} />

        <View style={s.content}>
          {!isContactsOnly && <CoupleOverview projection={projection} />}

          {(isTimelineOnly || projection.timeline.length > 0) && !isCeremonial && (
            <TimelineSection items={projection.timeline} />
          )}

          {isCeremonial && (
            <>
              <TimelineSection
                items={projection.timeline}
                title="Cronograma completo"
                subtitle="Visão geral do dia"
              />
              {projection.church && <ChurchSection projection={projection} />}
              <CeremonialSection profile={projection.ceremonial!} />
              <ContactsSection projection={projection} />
            </>
          )}

          {isChurchBand && <ChurchSection projection={projection} />}

          {isVendor && (
            <>
              <VendorSection projection={projection} />
            </>
          )}

          {!isCeremonial && !isChurchBand && !isVendor && (
            <>
              {projection.church && !isTimelineOnly && (
                <ChurchSection projection={projection} />
              )}
              <ContactsSection projection={projection} />
            </>
          )}

          {isContactsOnly && <ContactsSection projection={projection} />}
        </View>
      </Page>
    </Document>
  );
}
