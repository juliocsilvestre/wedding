export function normalizeExternalUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  const spotifyUriMatch = trimmed.match(/^spotify:playlist:([^?]+)/i);
  if (spotifyUriMatch?.[1]) {
    return `https://open.spotify.com/playlist/${spotifyUriMatch[1]}`;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (/^(?:open\.)?spotify\.com\//i.test(trimmed) || /^www\./i.test(trimmed)) {
    return `https://${trimmed.replace(/^\/+/, "")}`;
  }

  return trimmed;
}

export function isValidExternalUrl(value: string): boolean {
  const normalized = normalizeExternalUrl(value);
  if (!normalized) {
    return true;
  }

  try {
    const url = new URL(normalized);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
