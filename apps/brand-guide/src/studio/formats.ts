/** The canvas sizes of campaign graphics. */
export const FORMATS = [
  { id: "square", name: "Square post", width: 1080, height: 1080 },
  { id: "portrait", name: "Portrait post", width: 1080, height: 1350 },
  { id: "story", name: "Story", width: 1080, height: 1920 },
  { id: "link", name: "Link card", width: 1200, height: 630 },
  { id: "video", name: "Video cover", width: 1280, height: 720 },
  { id: "banner", name: "Profile banner", width: 1584, height: 396 },
  { id: "email", name: "Email header", width: 1200, height: 400 },
] as const;

export type FormatId = (typeof FORMATS)[number]["id"];

export const formatOf = (id: FormatId) => FORMATS.find((format) => format.id === id)!;
