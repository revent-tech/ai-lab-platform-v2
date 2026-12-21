import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import { Checkbox } from "@repo/ui/components/checkbox";
import { Field, FieldError } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { RadioCard, RadioGroup } from "@repo/ui/components/radio-group";
import { Textarea } from "@repo/ui/components/textarea";
import { cn } from "@repo/ui/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLocale, useTranslations } from "use-intl";
import { FormField, invalidProps } from "@/components/FormField.tsx";
import { Turnstile } from "@/components/Turnstile.tsx";
import { localePath } from "@/i18n/index.ts";
import { TURNSTILE_SITE_KEY } from "@/lib/env.ts";
import { fetchPartnerTerms, postForm, type FormError, type PartnerTerms } from "@/lib/forms-api.ts";
import {
  partnerSchema,
  type Msg,
  type PartnerData,
  type PartnerValues,
} from "@/lib/form-schemas.ts";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { CONTACT_EMAIL } from "@/contact.ts";
import { partnerLists } from "@/partners-data.ts";
import { PIcon } from "@/components/marketing/icons.tsx";

type Kind = "individual" | "company";
type Interest = "ready" | "custom" | "both";

const empty: PartnerValues = {
  kind: "individual",
  name: "",
  registration: "",
  country: "",
  website: "",
  contact: "",
  email: "",
  code: "AE",
  phone: "",
  interest: "ready",
  plan: "",
  agree: false,
};

/** The fields each step asks for, so a step is checked before the next one opens. */
const stepFields = [
  ["kind", "name", "registration", "country", "website"],
  ["contact", "email", "code", "phone", "interest", "plan"],
  ["agree"],
] as const;

/** The app's value for each interest the form offers. */
const interestValue = { ready: "ready-made", custom: "bespoke", both: "both" } as const;

const interestKey = {
  ready: "interestReadyMade",
  custom: "interestBespoke",
  both: "interestBoth",
} as const;

/** The application: three short steps, then a review that goes out by email. */
export function ApplyContent() {
  const t = useTranslations("partnersApply");
  const locale = useLocale();
  const lists = partnerLists[locale === "ar" ? "ar" : "en"];
  const tf = useTranslations("formsApi");
  const m: Msg = (key, values) => tf(`validation.${key}` as never, values as never) as string;
  // The schema's messages follow the locale, so it is rebuilt only when that changes.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const schema = useMemo(() => partnerSchema(m), [locale]);
  const {
    register,
    handleSubmit,
    trigger,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<PartnerValues, unknown, PartnerData>({
    resolver: zodResolver(schema),
    defaultValues: empty,
    mode: "onTouched",
  });
  const d = useWatch({ control });
  // The values the visitor reviewed: trimmed, the email lowercased, the phone as digits.
  const [r, setR] = useState<PartnerData | null>(null);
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
  const company = d.kind === "company";
  const f = (key: string) => t(`form.${key}` as never) as string;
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

  const reviewedCompany = r?.kind === "company";
  const dial =
    lists.codes
      .find(([id]) => id === r?.code)?.[1]
      .match(/\(\+\d+\)/)?.[0]
      .slice(1, -1) ?? "";
  const rows: [string, string][] = r
    ? (
        [
          [f("applyingAs"), reviewedCompany ? f("kindCompany") : f("kindIndividual")],
          [reviewedCompany ? f("companyName") : f("fullName"), r.name],
          [f("registrationNumber"), reviewedCompany ? r.registration : ""],
          [f("contactPerson"), r.contact],
          [f("country"), lists.countries.find(([id]) => id === r.country)?.[1] ?? ""],
          [f("website"), r.website],
          [f("email"), r.email],
          [f("phone"), `${dial} ${r.phone}`],
          [f("interestedIn"), f(interestKey[r.interest])],
          [f("plan"), r.plan],
        ] as [string, string][]
      ).filter(([, value]) => value.trim())
    : [];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}&body=${encodeURIComponent(text)}`;

  const advance = () => {
    moved.current = true;
    setStatus("");
    setError("");
    setStep((n) => n + 1);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 0 && !company && !getValues("contact")) setValue("contact", getValues("name"));
    if (step === 2 && !terms) return;
    if (step < 2) {
      // Only this step's fields have to be right before the next one opens.
      if (await trigger([...stepFields[step]!])) advance();
      return;
    }
    if (step === 2)
      await handleSubmit(
        (data) => {
          setR(data);
          advance();
        },
        (problems) => {
          // Something on an earlier step is wrong: go back to the first step that has a problem.
          const first = stepFields.findIndex((names) => names.some((name) => name in problems));
          if (first >= 0 && first < step) {
            moved.current = true;
            setStep(first);
          }
        },
      )();
  };
  const send = async () => {
    if (!terms || !r) return;
    setSending("sending");
    setError("");
    const result = await postForm("partner-applications", {
      applicantKind: r.kind,
      legalName: r.name,
      registrationNumber: reviewedCompany ? r.registration || undefined : undefined,
      country: r.country,
      website: r.website || undefined,
      contactPerson: r.contact,
      email: r.email,
      phoneCountry: r.code,
      phoneNational: r.phone,
      interestedIn: interestValue[r.interest],
      plan: r.plan,
      termsAccepted: r.agree,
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
      setValue("agree", false);
      setR(null);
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
            noValidate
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
                    onValueChange={(v) => setValue("kind", v as Kind)}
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
                    <FormField
                      id="partner-name"
                      text={company ? f("companyName") : f("fullName")}
                      error={errors.name?.message}
                    >
                      <Input
                        dir="auto"
                        {...register("name")}
                        {...invalidProps("partner-name", errors.name?.message)}
                      />
                    </FormField>
                    {company && (
                      <FormField
                        id="partner-registration"
                        text={f("registrationNumber")}
                        error={errors.registration?.message}
                      >
                        <Input
                          dir="auto"
                          {...register("registration")}
                          {...invalidProps("partner-registration", errors.registration?.message)}
                        />
                      </FormField>
                    )}
                    <FormField
                      id="partner-country"
                      text={f("country")}
                      error={errors.country?.message}
                    >
                      <NativeSelect
                        {...register("country")}
                        {...invalidProps("partner-country", errors.country?.message)}
                      >
                        <option value="">{f("countryEmpty")}</option>
                        {lists.countries.map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </NativeSelect>
                    </FormField>
                    <FormField
                      id="partner-website"
                      text={f("website")}
                      optional={f("optional")}
                      error={errors.website?.message}
                    >
                      <Input
                        type="url"
                        dir="ltr"
                        placeholder="https://"
                        {...register("website")}
                        {...invalidProps("partner-website", errors.website?.message)}
                      />
                    </FormField>
                  </div>
                </>
              )}
              {step === 1 && (
                <div className="grid gap-[17px]">
                  <FormField
                    id="partner-contact"
                    text={f("contactPerson")}
                    error={errors.contact?.message}
                  >
                    <Input
                      dir="auto"
                      {...register("contact")}
                      {...invalidProps("partner-contact", errors.contact?.message)}
                    />
                  </FormField>
                  <FormField id="partner-email" text={f("email")} error={errors.email?.message}>
                    <Input
                      type="email"
                      dir="ltr"
                      {...register("email")}
                      {...invalidProps("partner-email", errors.email?.message)}
                    />
                  </FormField>
                  <Field>
                    <Label htmlFor="partner-phone">{f("phone")}</Label>
                    <div dir="ltr" className="grid grid-cols-[36%_1fr] gap-2.5">
                      <NativeSelect aria-label={f("phoneCountryLabel")} {...register("code")}>
                        {lists.codes.map(([id, name]) => (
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
                        {...invalidProps("partner-phone", errors.phone?.message)}
                      />
                    </div>
                    <FieldError id="partner-phone-error">{errors.phone?.message}</FieldError>
                  </Field>
                  <FormField id="partner-interest" text={f("interestedIn")}>
                    <NativeSelect id="partner-interest" {...register("interest")}>
                      {(Object.keys(interestKey) as Interest[]).map((key) => (
                        <option key={key} value={key}>
                          {f(interestKey[key])}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>
                  <FormField id="partner-plan" text={f("plan")} error={errors.plan?.message}>
                    <Textarea
                      dir="auto"
                      rows={3}
                      placeholder={f("planPlaceholder")}
                      {...register("plan")}
                      {...invalidProps("partner-plan", errors.plan?.message)}
                    />
                  </FormField>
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
                  <Field className="my-5">
                    <Label className="flex gap-3">
                      <Checkbox
                        className="mt-[3px]"
                        checked={d.agree}
                        onCheckedChange={(v) =>
                          setValue("agree", v === true, { shouldValidate: true })
                        }
                        aria-invalid={errors.agree ? true : undefined}
                        aria-describedby={errors.agree ? "partner-agree-error" : undefined}
                      />
                      <span>{f("agree")}</span>
                    </Label>
                    <FieldError id="partner-agree-error">{errors.agree?.message}</FieldError>
                  </Field>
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
