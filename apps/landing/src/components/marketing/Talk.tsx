import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { anchor, wrap } from "@/lib/layout.ts";
import {
  CONTACT_CALL_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_LABEL,
  CONTACT_WHATSAPP,
} from "@/contact.ts";
import { PIcon, type PartnerIconName } from "./icons.tsx";

const contact: {
  icon: PartnerIconName;
  href: string;
  text?: string;
  key?: "whatsapp";
  ltr?: boolean;
}[] = [
  { icon: "mail", href: `mailto:${CONTACT_EMAIL}`, text: CONTACT_EMAIL },
  { icon: "phone", href: `tel:${CONTACT_PHONE}`, text: CONTACT_PHONE_LABEL, ltr: true },
  { icon: "chat", href: CONTACT_WHATSAPP, key: "whatsapp" },
];

/** The closing call-to-action: book a call, or reach the team lead directly. */
export function Talk({ ns }: { ns: "partnersEnd.talk" | "customAgentsEnd.talk" }) {
  const t = useTranslations(ns);
  return (
    <section
      id="talk"
      className={cn(
        wrap,
        anchor,
        "mb-[72px] grid grid-cols-[1fr_.8fr] items-center gap-[8%] rounded-[36px] bg-[radial-gradient(ellipse_at_95%_20%,color-mix(in_srgb,var(--color-brand-teal)_16%,transparent),transparent_78%),linear-gradient(125deg,color-mix(in_srgb,var(--color-brand-purple)_13%,transparent),color-mix(in_srgb,var(--color-brand-blue)_11%,transparent))] p-[clamp(36px,5.6vw,84px)] max-[1120px]:gap-[5%] max-[940px]:mx-auto max-[940px]:w-[min(88%,670px)] max-[940px]:grid-cols-1 max-[940px]:gap-9 max-[740px]:mb-11 max-[740px]:rounded-[26px] max-[740px]:px-[21px] max-[740px]:py-8 [&>*]:min-w-0",
      )}
    >
      <div>
        <Badge variant="eyebrow">{t("caption")}</Badge>
        <h2 className="mb-5 max-[740px]:text-[34px]">{t("title")}</h2>
        <p>{t("text")}</p>
        <Button asChild className="mt-[26px]">
          <a href={CONTACT_CALL_URL} target="_blank" rel="noopener">
            {t("book")}
            <PIcon name="up" />
          </a>
        </Button>
      </div>
      <Card className="p-[clamp(23px,2.8vw,42px)] max-[740px]:rounded-[18px] max-[740px]:p-[19px]">
        <div className="mb-6 flex items-center gap-4">
          <b className="grid size-[58px] place-items-center rounded-full bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-brand-purple)_19%,transparent),color-mix(in_srgb,var(--color-brand-blue)_20%,transparent))] text-[19px] font-medium text-brand max-[740px]:size-12 max-[740px]:text-base">
            {t("initials")}
          </b>
          <div>
            <h3 className="text-[21px] leading-[1.3]">{t("name")}</h3>
            <p className="mt-0.5 text-[15px]">{t("role")}</p>
          </div>
        </div>
        {contact.map(({ icon, href, text, key, ltr }) => (
          <a
            key={href}
            href={href}
            {...(key ? { target: "_blank", rel: "noopener" } : {})}
            className="mt-4 flex items-center gap-3 border-t border-border pt-4 font-medium [overflow-wrap:anywhere] max-[740px]:text-[15px]"
          >
            <PIcon name={icon} className="size-[15px] text-brand" />
            <bdi dir={ltr ? "ltr" : undefined}>{key ? t(key) : text}</bdi>
            <PIcon name="up" className="ms-auto size-[15px] text-brand" />
          </a>
        ))}
      </Card>
    </section>
  );
}
