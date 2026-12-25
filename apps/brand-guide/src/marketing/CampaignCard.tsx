import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { CopyButton } from "@/guide/CopyButton.tsx";
import type { Campaign } from "@/marketing/campaigns.ts";

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const { title, image, file, preset, channel, locale, caption, alt, url, status } = campaign;
  return (
    <article className="mb-[18px] break-inside-avoid rounded-[22px] border border-border p-4 dark:bg-card">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="w-full rounded-[12px] border border-border"
      />
      <div className="mt-4 flex items-center justify-between gap-3">
        <h3 className="text-base">{title}</h3>
        <Badge variant="status" tone={status === "Draft" ? "neutral" : "warning"}>
          {status === "Draft" ? "Draft" : "Needs Arabic review"}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">{channel}</p>
      <p lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="my-3 text-[15px]">
        {caption}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <a href={`#studio/${preset}`} aria-label={`Edit ${title} in the studio`}>
            Edit
          </a>
        </Button>
        <CopyButton text={`${caption}\n${url}`} label="Copy caption" what={title} />
        <CopyButton text={alt} label="Copy alt text" what={title} />
        <Button asChild variant="outline" size="sm">
          <a href={image} download={file} aria-label={`Download the ${title} graphic`}>
            Download
          </a>
        </Button>
      </div>
    </article>
  );
}
