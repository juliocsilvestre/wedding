import type { WeddingContent } from "@/lib/wedding/types";

export type WeddingProgress = {
  timeline: number;
  churchSongs: number;
  djSongs: number;
  band1Songs: number;
  band2Songs: number;
  ceremonialPending: number;
};

export function getWeddingProgress(content: WeddingContent): WeddingProgress {
  const ceremonialPending = countCeremonialPending(content);

  return {
    timeline: content.timeline.length,
    churchSongs: content.church.music.length,
    djSongs: content.vendors.dj.music.length,
    band1Songs: content.vendors.band1.music.length,
    band2Songs: content.vendors.band2.music.length,
    ceremonialPending,
  };
}

function countCeremonialPending(content: WeddingContent): number {
  let pending = 0;
  const { ceremonial } = content;

  if (!ceremonial.locations.trim()) pending += 1;
  if (!ceremonial.familyNotes.trim()) pending += 1;
  if (ceremonial.procession.length === 0) pending += 1;
  if (!ceremonial.technicalSheet.trim()) pending += 1;

  const sections = [
    ceremonial.preCeremony,
    ceremonial.ceremony,
    ceremonial.reception,
    ceremonial.party,
  ];

  for (const section of sections) {
    for (const value of Object.values(section)) {
      if (typeof value === "string" && !value.trim()) pending += 1;
      if (typeof value === "boolean" && value === false) pending += 1;
    }
  }

  return pending;
}
