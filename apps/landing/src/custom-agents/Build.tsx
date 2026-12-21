import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import { Input } from "@repo/ui/components/input";
import { Field, FieldError } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { cn } from "@repo/ui/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocale, useTranslations } from "use-intl";
import { FormField, invalidProps } from "@/components/FormField.tsx";
import { PIcon } from "@/components/marketing/icons.tsx";
import { Turnstile } from "@/components/Turnstile.tsx";
import { CONTACT_EMAIL } from "@/contact.ts";
import { localePath } from "@/i18n/index.ts";
import { TURNSTILE_SITE_KEY } from "@/lib/env.ts";
import { postForm, type FormError } from "@/lib/forms-api.ts";
import { briefSchema, type BriefData, type BriefValues, type Msg } from "@/lib/form-schemas.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { partnerLists } from "@/partners-data.ts";
import { quizComplete, STEPS, updateQuiz, useQuiz } from "./store.ts";

/** The quick check stores its option keys; the app's lead form wants these values. */
const sizeValue: Record<string, string> = { midMarket: "mid-market" };
const hoursValue: Record<string, string> = {
  under5: "under-5",
  h5to20: "5-20",
  h20to50: "20-50",
  h50plus: "50-plus",
};
const intentValue: Record<string, string> = {
  seePossible: "see-possible",
  tryAgent: "try-agent",
  buildCustom: "build-custom",
  asap: "asap",
};

const empty = { name: "", email: "", code: "AE", phone: "", company: "", website: "" };

/** What happens next, and a short brief to send to the team, with the check's answers added. */
export function Build() {
  const t = useTranslations("customAgentsBuild");
  const tq = useTranslations("customAgentsQuiz");
  const tf = useTranslations("formsApi");
  const locale = useLocale() as "en" | "ar";
  const codes = partnerLists[locale].codes;
  const quiz = useQuiz();
  const m: Msg = (key, values) => tf(`validation.${key}` as never, values as never) as string;
  // The schema's messages follow the locale, so it is rebuilt only when that changes.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const schema = useMemo(() => briefSchema(m), [locale]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BriefValues, unknown, BriefData>({
    resolver: zodResolver(schema),
    defaultValues: empty,
    mode: "onTouched",
  });
  // The values the visitor reviewed: trimmed, the email lowercased, the phone as digits.
  const [d, setD] = useState<BriefData | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<FormError | "">("");
  const [token, setToken] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  // A honeypot: people never see this field, so a value in it means a script filled the form.
  const [fax, setFax] = useState("");
  const f = (key: string) => t(`form.${key}` as never) as string;
  const withQuiz = quizComplete(quiz);

  const dial =
    codes
      .find(([id]) => id === d?.code)?.[1]
      .match(/\(\+\d+\)/)?.[0]
      .slice(1, -1) ?? "";
  const answer = (key: (typeof STEPS)[number]) => {
    if (key === "pain" || key === "notes") return quiz[key].trim();
    if (key === "areas")
      return quiz.areas
        .map((a) => tq(`options.areas.${a as "sales"}`))
        .join(locale === "ar" ? "، " : ", ");
    const v = quiz[key];
    return v ? tq(`options.${key}.${v}` as "options.size.smb") : "";
  };
  const rows: [string, string][] = (
    [
      [f("name"), d?.name ?? ""],
      [f("email"), d?.email ?? ""],
      [f("phone"), d ? `${dial} ${d.phone}` : ""],
      [f("company"), d?.company ?? ""],
      [f("website"), d?.website ?? ""],
      ...(withQuiz ? STEPS.map((k) => [tq(`q.${k}`), answer(k)] as [string, string]) : []),
    ] as [string, string][]
  ).filter(([, v]) => v.trim());
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}&body=${encodeURIComponent(text)}`;

  const submit = handleSubmit((data) => {
    setD(data);
    setStatus("");
    setError("");
    setReviewing(true);
  });
  const send = async () => {
    if (!d) return;
    setSending("sending");
    setError("");
    const result = await postForm("bespoke-leads", {
      source: withQuiz ? "qualifier" : "form",
      name: d.name,
      email: d.email,
      phoneCountry: d.code,
      phoneNational: d.phone,
      company: d.company || undefined,
      website: d.website || undefined,
      locale,
      fax,
      captchaToken: token ?? undefined,
      answers: withQuiz
        ? {
            companySize: quiz.size ? (sizeValue[quiz.size] ?? quiz.size) : undefined,
            areas: quiz.areas.length > 0 ? quiz.areas : undefined,
            pain: quiz.pain.trim() || undefined,
            weeklyHours: quiz.hours ? (hoursValue[quiz.hours] ?? quiz.hours) : undefined,
            intent: quiz.intent ? (intentValue[quiz.intent] ?? quiz.intent) : undefined,
            notes: quiz.notes.trim() || undefined,
          }
        : undefined,
    });
    if (result.ok) {
      setSending("sent");
      return;
    }
    setSending("idle");
    setError(result.error);
    // A Turnstile token works once, so the next attempt needs a new one.
    setAttempts((n) => n + 1);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(t("copied"));
    } catch {
      setStatus(t("copyFailed"));
    }
  };

  return (
    <div id="build" className={cn(anchor, "border-y border-border bg-card")}>
      <div className={cn(wrap, block, split, "items-start")}>
        <div>
          <Badge variant="eyebrow">{t("caption")}</Badge>
          <h2 className="mb-5">{t("title")}</h2>
          <p>{t("text")}</p>
          <ol className="mt-[30px] flex flex-col gap-[22px]">
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex items-baseline gap-4">
                <span className="text-sm font-medium text-brand">{`0${i + 1}`}</span>
                <div className="text-base">{t(`steps.${i}`)}</div>
              </li>
            ))}
          </ol>
          <a
            className="mt-[25px] flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href="#talk"
          >
            <PIcon name="chat" />
            {t("direct")}
            <PIcon name="right" />
          </a>
        </div>
        <Card asChild>
          <form
            onSubmit={submit}
            noValidate
            autoComplete="off"
            // Before hydration a submit does nothing, rather than reload with details in the URL.
            method="dialog"
            className="scroll-mt-2.5 p-[clamp(24px,3.1vw,42px)] max-[740px]:p-[22px]"
          >
            <h3 className="mb-5">{t("formTitle")}</h3>
            {withQuiz && (
              <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-secondary px-3.5 py-2.5 text-sm font-medium">
                <PIcon name="check" className="text-(--status-success)" />
                <span>{t("quizNote")}</span>
                <a
                  className="ms-auto text-brand underline underline-offset-[3px]"
                  href="#agent"
                  onClick={() => updateQuiz({ step: 0 })}
                >
                  {t("edit")}
                </a>
              </div>
            )}
            {!reviewing ? (
              <div className="grid gap-[17px]">
                <FormField id="brief-name" text={f("name")} error={errors.name?.message}>
                  <Input
                    dir="auto"
                    {...register("name")}
                    {...invalidProps("brief-name", errors.name?.message)}
                  />
                </FormField>
                <FormField id="brief-email" text={f("email")} error={errors.email?.message}>
                  <Input
                    type="email"
                    dir="ltr"
                    placeholder="name@company.com"
                    {...register("email")}
                    {...invalidProps("brief-email", errors.email?.message)}
                  />
                </FormField>
                <Field>
                  <Label htmlFor="brief-phone">{f("phone")}</Label>
                  <div dir="ltr" className="grid grid-cols-[36%_1fr] gap-2.5">
                    <NativeSelect aria-label={f("phoneCountryLabel")} {...register("code")}>
                      {codes.map(([id, name]) => (
                        <option key={id} value={id}>
                          {name}
                        </option>
                      ))}
                    </NativeSelect>
                    <Input
                      type="tel"
                      dir="ltr"
                      inputMode="numeric"
                      placeholder="501234567"
                      {...register("phone")}
                      {...invalidProps("brief-phone", errors.phone?.message)}
                    />
                  </div>
                  <FieldError id="brief-phone-error">{errors.phone?.message}</FieldError>
                </Field>
                <FormField
                  id="brief-company"
                  text={f("company")}
                  optional={f("optional")}
                  error={errors.company?.message}
                >
                  <Input
                    dir="auto"
                    {...register("company")}
                    {...invalidProps("brief-company", errors.company?.message)}
                  />
                </FormField>
                <FormField
                  id="brief-website"
                  text={f("website")}
                  optional={f("optional")}
                  error={errors.website?.message}
                >
                  <Input
                    type="url"
                    dir="ltr"
                    placeholder="https://"
                    {...register("website")}
                    {...invalidProps("brief-website", errors.website?.message)}
                  />
                </FormField>
                <Button type="submit" className="mt-1.5">
                  {t("review")}
                  <PIcon name="right" />
                </Button>
              </div>
            ) : sending === "sent" ? (
              <div role="status" className="py-2">
                <PIcon name="check" className="text-(--status-success)" />
                <p className="mt-3 text-xl font-medium">{t("sentTitle")}</p>
                <p className="mt-2 text-[15px] leading-[1.6]">{t("sentText")}</p>
              </div>
            ) : (
              <div className="relative">
                <dl className="[overflow-wrap:anywhere]">
                  {rows.map(([k, v]) => (
                    <div key={k} className="mt-2.5">
                      <dt className="text-[13px] text-muted-foreground">{k}</dt>
                      <dd dir="auto" className="font-medium whitespace-pre-line text-foreground">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[15px] leading-[1.6]">{t("reviewNote")}</p>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
                >
                  <label>
                    Fax
                    <input
                      type="text"
                      name="fax"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fax}
                      onChange={(e) => setFax(e.target.value)}
                    />
                  </label>
                </div>
                <Turnstile language={locale} onToken={setToken} resetKey={attempts} />
                {error && (
                  <p role="alert" className="mt-4 text-sm font-medium text-error">
                    {tf(`errors.${error}` as never)}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Button
                    type="button"
                    size="sm"
                    onClick={send}
                    disabled={sending === "sending" || (!!TURNSTILE_SITE_KEY && !token)}
                  >
                    {sending === "sending" ? tf("sending") : t("sendNow")}
                    <PIcon name="right" />
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={mailto}>
                      {t("send")}
                      <PIcon name="mail" />
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="link"
                    className="gap-2 font-semibold"
                    onClick={copy}
                  >
                    <PIcon name="copy" />
                    {t("copy")}
                  </Button>
                  <span role="status" className="text-sm">
                    {status}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="link"
                  className="mt-3 font-semibold"
                  onClick={() => {
                    setError("");
                    setReviewing(false);
                  }}
                >
                  {t("editDetails")}
                </Button>
              </div>
            )}
            <p className="mt-6 text-sm leading-[1.6]">
              {f("privacy")}{" "}
              <a
                className="text-brand underline underline-offset-[3px]"
                href={localePath(locale, "/privacy")}
              >
                {t("privacyLink")}
              </a>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}
