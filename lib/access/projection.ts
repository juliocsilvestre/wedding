import type { AccessProjection, ResolvedAccess } from "@/lib/access/types";
import type { AccessRole, WeddingContent } from "@/lib/wedding/types";

export function projectContent(content: WeddingContent, role: AccessRole): AccessProjection {
  const timeline =
    role === "ceremonial"
      ? content.timeline
      : content.timeline.filter((item) => item.audience.includes(role));

  const contacts = content.contacts.filter((contact) => contact.visibleTo.includes(role));

  const base: AccessProjection = {
    role,
    couple: content.couple,
    timeline,
    contacts,
  };

  if (role === "ceremonial") {
    return {
      ...base,
      church: content.church,
      ceremonial: content.ceremonial,
      churchBandVendor: content.vendors.churchBand,
    };
  }

  if (role === "churchBand") {
    return {
      ...base,
      church: content.church,
      vendor: { key: "churchBand", ...content.vendors.churchBand },
    };
  }

  return {
    ...base,
    vendor: { key: role, ...content.vendors[role] },
  };
}

export function resolveAccess(resolved: ResolvedAccess): AccessProjection {
  return projectContent(resolved.content, resolved.role);
}
