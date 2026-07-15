import { Link, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";

import { pdfStyles as s } from "@/lib/pdf/theme";

export function PdfHeader({
  eyebrow,
  title,
  meta,
  badge,
}: {
  eyebrow: string;
  title: string;
  meta: string;
  badge: string;
}) {
  const badgeText = badge.length > 28 ? `${badge.slice(0, 26)}…` : badge;

  return (
    <View fixed style={s.header}>
      <View style={s.headerAccent} />
      <View style={s.headerTopRow}>
        <View style={s.monogram}>
          <Text style={s.monogramText}>T·J</Text>
        </View>
        <Text style={s.headerEyebrow}>{eyebrow}</Text>
        <View style={s.headerBadge}>
          <Text style={s.headerBadgeText}>{badgeText}</Text>
        </View>
      </View>
      <View style={s.headerBodyRow}>
        <View style={s.headerBodySpacer} />
        <View style={s.headerCopy}>
          <Text style={s.headerTitle}>{title}</Text>
          <Text style={s.headerMeta}>{meta}</Text>
        </View>
      </View>
    </View>
  );
}

export function PdfFooter({ generatedAt }: { generatedAt: Date }) {
  return (
    <View fixed style={s.footer}>
      <Text style={s.footerText}>Thaiany & Julio · Documento operacional confidencial</Text>
      <Text
        style={s.footerText}
        render={({ pageNumber, totalPages }) =>
          `Página ${pageNumber} de ${totalPages} · Gerado em ${generatedAt.toLocaleString("pt-BR")}`
        }
      />
    </View>
  );
}

export function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <View style={s.section}>
      <View style={s.sectionTitleWrap} minPresenceAhead={40}>
        <Text style={s.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={s.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      <View>{children}</View>
    </View>
  );
}

export function InfoCards({
  items,
}: {
  items: Array<{ label: string; value: string }>;
}) {
  const visible = items.filter((item) => item.value.trim());
  if (visible.length === 0) return null;

  return (
    <View style={s.infoGrid}>
      {visible.map((item) => (
        <View key={item.label} style={s.infoCard}>
          <Text style={s.label}>{item.label}</Text>
          <Text style={s.paragraph}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

export function ParagraphBlock({ label, text }: { label: string; text: string }) {
  if (!text.trim()) return null;

  return (
    <View style={{ marginBottom: 8 }}>
      <Text style={s.label}>{label}</Text>
      <Text style={s.paragraph}>{text}</Text>
    </View>
  );
}

export function ExternalLinkBlock({
  label,
  url,
  linkText = "Abrir link",
}: {
  label: string;
  url: string;
  linkText?: string;
}) {
  const href = url.trim();
  if (!href) return null;

  return (
    <View style={{ marginBottom: 8 }}>
      <Text style={s.label}>{label}</Text>
      <Link src={href}>
        <Text style={s.link}>{linkText}</Text>
      </Link>
    </View>
  );
}

export function EmptyNote({ message }: { message: string }) {
  return <Text style={s.empty}>{message}</Text>;
}

type Column<T> = {
  key: keyof T | string;
  title: string;
  width: string;
  render?: (row: T) => string;
};

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  emptyMessage,
}: {
  columns: Column<T>[];
  rows: T[];
  emptyMessage: string;
}) {
  if (rows.length === 0) {
    return <EmptyNote message={emptyMessage} />;
  }

  return (
    <View style={s.table}>
      <View style={s.tableHead}>
        {columns.map((column) => (
          <Text key={String(column.key)} style={[s.th, { width: column.width }]}>
            {column.title}
          </Text>
        ))}
      </View>
      {rows.map((row, index) => (
        <View
          key={row.id}
          style={[s.tableRow, index === rows.length - 1 ? s.tableRowLast : {}]}
        >
          {columns.map((column) => {
            const value = column.render
              ? column.render(row)
              : String((row as Record<string, unknown>)[column.key as string] ?? "");

            return (
              <Text key={String(column.key)} style={[s.td, { width: column.width }]}>
                {value || "—"}
              </Text>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export function QAList({
  items,
}: {
  items: Array<{ id: string; question: string; answer: string }>;
}) {
  if (items.length === 0) {
    return <EmptyNote message="Nenhuma resposta registrada nesta seção." />;
  }

  return (
    <View>
      {items.map((item) => (
        <View key={item.id} style={s.qaItem}>
          <Text style={s.qaQuestion}>{item.question}</Text>
          <Text style={s.qaAnswer}>{item.answer.trim() || "A definir"}</Text>
        </View>
      ))}
    </View>
  );
}

export function TagList({ tags, activeTags }: { tags: string[]; activeTags: string[] }) {
  return (
    <View style={s.tagWrap}>
      {tags.map((tag) => {
        const active = activeTags.includes(tag);
        return (
          <Text
            key={tag}
            style={[s.tag, active ? s.tagActive : {}]}
          >
            {active ? "• " : ""}
            {tag}
          </Text>
        );
      })}
    </View>
  );
}

import { formatWeddingDate, formatWeddingDateLong } from "@/lib/wedding/format-date";

export { formatWeddingDate, formatWeddingDateLong };

export function formatTimeRange(startsAt: string, endsAt: string) {
  if (!startsAt && !endsAt) return "—";
  if (!endsAt) return startsAt;
  return `${startsAt} – ${endsAt}`;
}

export function hasText(value: string) {
  return value.trim().length > 0;
}
