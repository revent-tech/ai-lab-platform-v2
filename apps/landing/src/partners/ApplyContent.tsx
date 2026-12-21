import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import { Checkbox } from "@repo/ui/components/checkbox";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { RadioCard, RadioGroup } from "@repo/ui/components/radio-group";
import { Textarea } from "@repo/ui/components/textarea";
import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocale, useTranslations } from "use-intl";
import { Turnstile } from "@/components/Turnstile.tsx";
import { localePath } from "@/i18n/index.ts";
import { TURNSTILE_SITE_KEY } from "@/lib/env.ts";
import { fetchPartnerTerms, postForm, type FormError, type PartnerTerms } from "@/lib/forms-api.ts";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { CONTACT_EMAIL } from "@/contact.ts";
import { partnerLists } from "@/partners-data.ts";
import { PIcon } from "@/components/marketing/icons.tsx";

type Kind = "individual" | "company";
type Interest = "ready" | "custom" | "both";

const empty = {
  kind: "individual" as Kind,
  name: "",
  registration: "",
  country: "",
  website: "",
  contact: "",
  email: "",
  code: "AE",
  phone: "",
  interest: "ready" as Interest,
  plan: "",
  agree: false,
};
type Draft = typeof empty;

/** The app's value for each interest the form offers. */
const interestValue = { ready: "ready-made", custom: "bespoke", both: "both" } as const;

const interestKey = {
  ready: "interestReadyMade",
  custom: "interestBespoke",
  both: "interestBoth",
} as const;

function Field({
  text,
  optional,
  children,
}: {
  text: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <Label>
      <span>
        {text}
        {optional && (
          <small className="ms-[5px] text-[13px] font-normal text-muted-foreground">
            {optional}
          </small>
        )}
      </span>
      <div className="mt-1.5">{children}</div>
    </Label>
  );
}

/** The application: three short steps, then a review that goes out by email. */
export function ApplyContent() {
  const t = useTranslations("partnersApply");
  const locale = useLocale();
  const lists = partnerLists[locale === "ar" ? "ar" : "en"];
  const [d, setD] = useState<Draft>(empty);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("");
  // The terms come from the app, which records consent against their version. `undefined` while
  // loading, `null` when they could not be read.
  const [terms, setTerms] = useState<PartnerTerms | null | undefined>(undefined);
  const [sending, setSending] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<FormError | "">("");
  const [token, setToken] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  // A honeypot: people never see this field, so a value in it means a script filled the form.
  const [fax, setFax] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const legend = useRef<HTMLLegendElement>(null);
  const moved = useRef(false);
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setD((p) => ({ ...p, [key]: value }));
  const company = d.kind === "company";
  const f = (key: string) => t(`form.${key}` as never) as string;
  const tf = useTranslations("formsApi");
  const lang = locale === "ar" ? "ar" : "en";

  const loadTerms = () => {
    setTerms(undefined);
    void fetchPartnerTerms(lang).then(setTerms);
  };
  useEffect(() => {
    let current = true;
    void fetchPartnerTerms(lang).then((value) => current && setTerms(value));
    return () => {
      current = false;
    };
  }, [lang]);

  useEffect(() => {
    if (!moved.current) return;
    legend.current?.focus({ preventScroll: true });
    form.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const dial =
    lists.codes
      .find(([id]) => id === d.code)?.[1]
      .match(/\(\+\d+\)/)?.[0]
      .slice(1, -1) ?? "";
  const rows: [string, string][] = (
    [
      [f("applyingAs"), company ? f("kindCompany") : f("kindIndividual")],
      [company ? f("companyName") : f("fullName"), d.name],
      [f("registrationNumber"), company ? d.registration : ""],
      [f("contactPerson"), d.contact],
      [f("country"), lists.countries.find(([id]) => id === d.country)?.[1] ?? ""],
      [f("website"), d.website],
      [f("email"), d.email],
      [f("phone"), `${dial} ${d.phone}`],
      [f("interestedIn"), f(interestKey[d.interest])],
      [f("plan"), d.plan],
    ] as [string, string][]
  ).filter(([, value]) => value.trim());
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}&body=${encodeURIComponent(text)}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step === 0 && !company && !d.contact) set("contact", d.name);
    if (step === 2 && !terms) return;
    if (step < 3) {
      moved.current = true;
      setStatus("");
      setError("");
      setStep(step + 1);
    }
  };
  const send = async () => {
    if (!terms) return;
    setSending("sending");
    setError("");
    const result = await postForm("partner-applications", {
      applicantKind: d.kind,
      legalName: d.name.trim(),
      registrationNumber: company ? d.registration.trim() || undefined : undefined,
      country: d.country,
      website: d.website.trim() || undefined,
      contactPerson: d.contact.trim(),
      email: d.email.trim(),
      phoneCountry: d.code,
      phoneNational: d.phone.trim(),
      interestedIn: interestValue[d.interest],
      plan: d.plan.trim(),
      termsAccepted: d.agree,
      termsVersion: terms.version,
      locale,
      fax,
      captchaToken: token ?? undefined,
    });
    if (result.ok) {
      setSending("sent");
      return;
    }
    setSending("idle");
    setError(result.error);
    // A Turnstile token works once, so the next attempt needs a new one.
    setAttempts((n) => n + 1);
    if (result.error === "terms-stale") {
      // The wording changed since this page loaded: show the new one and ask again.
      set("agree", false);
      loadTerms();
      moved.current = true;
      setStep(2);
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(t("copied"));
    } catch {
      setStatus(t("copyFailed"));
    }
  };

  const legends = [t("whoTitle"), t("reachTitle"), f("readTerms"), t("reviewTitle")];

  return (
    <div id="apply" className={cn(anchor, "border-y border-border bg-card")}>
      <div
        className={cn(
          wrap,
          block,
          "grid grid-cols-[1fr_1.12fr] items-start gap-[8%] max-[940px]:mx-auto max-[940px]:w-[min(88%,670px)] max-[940px]:grid-cols-1 max-[940px]:gap-9 max-[1120px]:gap-[5%] [&>*]:min-w-0",
        )}
      >
        <div className="sticky top-[130px] max-[940px]:static">
          <Badge variant="eyebrow">{t("caption")}</Badge>
          <h2 className="mb-5">{t("title")}</h2>
          <p>{t("text")}</p>
          <a
            className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href="#talk"
          >
            <PIcon name="chat" />
            {t("specialist")}
          </a>
        </div>
        <Card asChild>
          <form
            ref={form}
            onSubmit={submit}
            autoComplete="off"
            // Before the island hydrates, a submit does nothing: the default would reload the page
            // with the details in the address bar.
            method="dialog"
            className="scroll-mt-4 p-[clamp(24px,3.1vw,42px)] max-[740px]:p-[22px]"
          >
            <ol className="mb-8 flex gap-2 text-sm font-medium text-muted-foreground max-[740px]:text-[13px]">
              {(t.raw("steps") as string[]).map((name, i) => (
                <li
                  key={name}
                  aria-current={i === step ? "step" : undefined}
                  className={cn(
                    "flex-1 before:mb-[9px] before:block before:h-[5px] before:rounded-md before:bg-secondary before:content-[''] aria-[current]:text-brand",
                    i <= step && "before:bg-(--color-brand-purple)",
                  )}
                >
                  {name}
                </li>
              ))}
            </ol>
            <fieldset className="relative min-w-0">
              <legend
                ref={legend}
                tabIndex={-1}
                className={cn(
                  "mb-5 text-[25px] leading-[1.24] font-medium outline-none",
                  step === 3 && sending === "sent" && "sr-only",
                )}
              >
                {legends[step]}
              </legend>
              {step === 0 && (
                <>
                  <RadioGroup
                    className="mb-[22px]"
                    aria-label={legends[0]}
                    value={d.kind}
                    onValueChange={(v) => set("kind", v as Kind)}
                  >
                    {(
                      [
                        ["individual", "user", f("kindIndividual")],
                        ["company", "company", f("kindCompany")],
                      ] as const
                    ).map(([value, icon, text]) => (
                      <RadioCard
                        key={value}
                        value={value}
                        className="max-[740px]:gap-1.5 max-[740px]:text-sm"
                      >
                        <PIcon name={icon} />
                        {text}
                      </RadioCard>
                    ))}
                  </RadioGroup>
                  <div className="grid gap-[17px]">
                    <Field text={company ? f("companyName") : f("fullName")}>
                      <Input
                        required
                        maxLength={160}
                        dir="auto"
                        value={d.name}
                        onChange={(e) => set("name", e.target.value)}
                      />
                    </Field>
                    {company && (
                      <Field text={f("registrationNumber")}>
                        <Input
                          dir="auto"
                          value={d.registration}
                          onChange={(e) => set("registration", e.target.value)}
                        />
                      </Field>
                    )}
                    <Field text={f("country")}>
                      <NativeSelect
                        required
                        value={d.country}
                        onChange={(e) => set("country", e.target.value)}
                      >
                        <option value="">{f("countryEmpty")}</option>
                        {lists.countries.map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </NativeSelect>
                    </Field>
                    <Field text={f("website")} optional={f("optional")}>
                      <Input
                        type="url"
                        dir="ltr"
                        placeholder="https://"
                        value={d.website}
                        onChange={(e) => set("website", e.target.value)}
                      />
                    </Field>
                  </div>
                </>
              )}
              {step === 1 && (
                <div className="grid gap-[17px]">
                  <Field text={f("contactPerson")}>
                    <Input
                      required
                      dir="auto"
                      value={d.contact}
                      onChange={(e) => set("contact", e.target.value)}
                    />
                  </Field>
                  <Field text={f("email")}>
                    <Input
                      required
                      type="email"
                      dir="ltr"
                      value={d.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </Field>
                  <div>
                    <Label htmlFor="partner-phone">{f("phone")}</Label>
                    <div dir="ltr" className="grid grid-cols-[36%_1fr] gap-2.5">
                      <NativeSelect
                        aria-label={f("phoneCountryLabel")}
                        value={d.code}
                        onChange={(e) => set("code", e.target.value)}
                      >
                        {lists.codes.map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </NativeSelect>
                      <Input
                        id="partner-phone"
                        required
                        type="tel"
                        dir="ltr"
                        inputMode="numeric"
                        pattern="[0-9]{5,15}"
                        placeholder="501234567"
                        value={d.phone}
                        onChange={(e) => set("phone", e.target.value)}
                      />
                    </div>
                  </div>
                  <Field text={f("interestedIn")}>
                    <NativeSelect
                      value={d.interest}
                      onChange={(e) => set("interest", e.target.value as Interest)}
                    >
                      {(Object.keys(interestKey) as Interest[]).map((key) => (
                        <option key={key} value={key}>
                          {f(interestKey[key])}
                        </option>
                      ))}
                    </NativeSelect>
                  </Field>
                  <Field text={f("plan")}>
                    <Textarea
                      required
                      dir="auto"
                      rows={3}
                      placeholder={f("planPlaceholder")}
                      value={d.plan}
                      onChange={(e) => set("plan", e.target.value)}
                    />
                  </Field>
                </div>
              )}
              {step === 2 && (
                <>
                  {terms ? (
                    <ol className="ps-5 [&>li]:mb-3 [&>li]:list-decimal [&>li]:text-[15px] [&>li]:leading-[1.6] [&>li]:text-muted-foreground">
                      {terms.terms.map((term) => (
                        <li key={term}>{term}</li>
                      ))}
                    </ol>
                  ) : terms === undefined ? (
                    <p role="status" className="text-[15px]">
                      {t("termsLoading")}
                    </p>
                  ) : (
                    <div role="alert" className="text-[15px]">
                      <p className="font-medium text-error">{t("termsFailed")}</p>
                      <Button
                        type="button"
                        variant="link"
                        className="font-semibold"
                        onClick={loadTerms}
                      >
                        {t("termsRetry")}
                      </Button>
                    </div>
                  )}
                  {error === "terms-stale" && (
                    <p role="alert" className="mt-3 text-sm font-medium text-error">
                      {tf("errors.terms-stale")}
                    </p>
                  )}
                  <Label className="my-5 flex gap-3">
                    <Checkbox
                      className="mt-[3px]"
                      required
                      checked={d.agree}
                      onCheckedChange={(v) => set("agree", v === true)}
                    />
                    <span>{f("agree")}</span>
                  </Label>
                  <p className="text-[15px] leading-[1.6]">
                    {f("privacy")}{" "}
                    <a
                      className="text-brand underline underline-offset-[3px]"
                      href={localePath(locale as "en" | "ar", "/privacy")}
                    >
                      {t("privacyLink")}
                    </a>
                  </p>
                </>
              )}
              {step === 3 && sending === "sent" && (
                <div role="status" className="py-2">
                  <PIcon name="check" className="text-(--status-success)" />
                  <p className="mt-3 text-xl font-medium">{t("sentTitle")}</p>
                  <p className="mt-2 text-[15px] leading-[1.6]">{t("sentText")}</p>
                </div>
              )}
              {step === 3 && sending !== "sent" && (
                <>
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
                  <Turnstile language={lang} onToken={setToken} resetKey={attempts} />
                  {error && error !== "terms-stale" && (
                    <p role="alert" className="mt-4 text-sm font-medium text-error">
                      {tf(`errors.${error}` as never)}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Button
                      type="button"
                      size="sm"
                      onClick={send}
                      disabled={sending === "sending" || !terms || (!!TURNSTILE_SITE_KEY && !token)}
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
                </>
              )}
            </fieldset>
            <div className="mt-[26px] flex items-center justify-between gap-3.5">
              {step > 0 && sending !== "sent" ? (
                <Button
                  type="button"
                  variant="link"
                  className="font-semibold"
                  onClick={() => {
                    moved.current = true;
                    setStep(step - 1);
                  }}
                >
                  {t("back")}
                </Button>
              ) : (
                <span />
              )}
              {step < 3 && (
                <Button type="submit" size="sm" disabled={step === 2 && !terms}>
                  {step === 2 ? t("toReview") : t("next")}
                  <PIcon name="right" />
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
