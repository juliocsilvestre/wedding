export type VendorKey = "churchBand" | "dj" | "band1" | "band2";

export type AccessRole = "ceremonial" | VendorKey;

export type TimelineItem = {
  id: string;
  title: string;
  date: string;
  startsAt: string;
  endsAt: string;
  location: string;
  responsible: string;
  description: string;
  notes: string;
  audience: AccessRole[];
};

export type MusicItem = {
  id: string;
  moment: string;
  title: string;
  artist: string;
  url: string;
  notes: string;
  required: boolean;
};

export type VendorPlan = {
  name: string;
  contactName: string;
  contactPhone: string;
  schedule: TimelineItem[];
  music: MusicItem[];
  forbiddenSongs: string[];
  instructions: string;
  playlistUrl: string;
};

export type CeremonialProfile = {
  communication: { emails: string[]; phones: string[] };
  locations: string;
  familyNotes: string;
  procession: Array<{
    id: string;
    group: string;
    name: string;
    age: string;
    guardian: string;
    phone: string;
    email: string;
    relationship: string;
    signsAtAltar: boolean;
  }>;
  technicalSheet: string;
  services: string;
  preCeremony: Record<string, string | boolean>;
  ceremony: Record<string, string | boolean>;
  reception: Record<string, string | boolean>;
  party: Record<string, string | boolean>;
  protocolPhotos: string[];
  notes: string;
};

export type WeddingContent = {
  couple: {
    names: string;
    weddingDate: string;
    church: string;
    reception: string;
  };
  timeline: TimelineItem[];
  church: { music: MusicItem[]; notes: string };
  vendors: Record<VendorKey, VendorPlan>;
  ceremonial: CeremonialProfile;
  contacts: Array<{
    id: string;
    role: string;
    name: string;
    phone: string;
    email: string;
    visibleTo: AccessRole[];
  }>;
  finance: {
    suppliers: Array<{
      id: string;
      name: string;
      total: number;
      paid: number;
      dueDate: string;
    }>;
    bankNotes: string;
  };
};
