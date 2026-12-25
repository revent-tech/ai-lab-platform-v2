import { Button } from "@repo/ui/components/button";
import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Textarea } from "@repo/ui/components/textarea";
import { useToast } from "@repo/ui/components/toast";
import { useText } from "@/guide/locale.ts";

export default function RequestDemo() {
  const t = useText();
  const toast = useToast();
  return (
    <form
      className="grid grid-cols-2 gap-[18px] max-[560px]:grid-cols-1"
      onSubmit={(e) => {
        e.preventDefault();
        toast(t("The form is complete.", "النموذج مكتمل."));
      }}
    >
      <h3 className="col-span-full text-[26px] leading-tight tracking-[-0.04em]">
        {t("Request a demo", "اطلب عرضًا توضيحيًا")}
      </h3>
      <Field>
        <Label htmlFor="demo-name">{t("Full name", "الاسم الكامل")}</Label>
        <Input id="demo-name" required autoComplete="name" />
      </Field>
      <Field>
        <Label htmlFor="demo-email">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
        <Input id="demo-email" type="email" dir="ltr" required placeholder="name@example.com" />
      </Field>
      <Field className="col-span-full">
        <Label htmlFor="demo-department">{t("Department", "القسم")}</Label>
        <NativeSelect id="demo-department" required defaultValue="">
          <option value="">{t("Choose a department", "اختر القسم")}</option>
          <option value="marketing">{t("Marketing", "التسويق")}</option>
          <option value="sales">{t("Sales", "المبيعات")}</option>
          <option value="hr">{t("HR", "الموارد البشرية")}</option>
        </NativeSelect>
      </Field>
      <Field className="col-span-full">
        <Label htmlFor="demo-task">
          {t("What would you like to automate?", "ما المهمة التي تريد أتمتتها؟")}
        </Label>
        <Textarea id="demo-task" maxLength={300} />
      </Field>
      <Button type="submit" className="justify-self-start">
        {t("Request a demo", "اطلب عرضًا توضيحيًا")}
      </Button>
    </form>
  );
}
