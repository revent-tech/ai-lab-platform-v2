import type { PartnerIconName } from "@/components/marketing/icons.tsx";

export const sizeIcons: Record<string, PartnerIconName> = {
  startup: "send",
  smb: "company",
  midMarket: "layers",
  enterprise: "trend",
};
export const optionKeys = {
  size: ["startup", "smb", "midMarket", "enterprise"],
  areas: ["sales", "marketing", "operations", "finance", "hr", "support", "other"],
  hours: ["under5", "h5to20", "h20to50", "h50plus"],
  intent: ["seePossible", "tryAgent", "buildCustom", "asap"],
} as const;

export const choice =
  "min-h-[55px] justify-start gap-2.5 rounded-[14px] px-4 py-3 text-start font-medium whitespace-normal max-[1080px]:gap-1.5 max-[1080px]:p-2.5 max-[1080px]:text-[15px]";
