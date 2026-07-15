import type { AccessRole, CeremonialProfile, TimelineItem, VendorKey, VendorPlan, WeddingContent } from "@/lib/wedding/types";

export type AccessProjection = {
  role: AccessRole;
  couple: WeddingContent["couple"];
  timeline: TimelineItem[];
  church?: WeddingContent["church"];
  contacts: WeddingContent["contacts"];
  vendor?: VendorPlan & { key: VendorKey };
  ceremonial?: CeremonialProfile;
  churchBandVendor?: VendorPlan;
};

export type ResolvedAccess = {
  role: AccessRole;
  content: WeddingContent;
};
