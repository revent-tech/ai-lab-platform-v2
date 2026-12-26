import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
} from "@repo/ui/components/breadcrumb";
import { useText } from "@/guide/locale.ts";

export default function Breadcrumbs() {
  const t = useText();
  return (
    <Breadcrumb label={t("Breadcrumb", "مسار الصفحة")}>
      <BreadcrumbItem>
        <BreadcrumbLink href="#top">{t("Home", "الرئيسية")}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbLink href="#agents">{t("Agents", "الوكلاء")}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>{t("Growth Officer", "مدير النمو")}</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}
