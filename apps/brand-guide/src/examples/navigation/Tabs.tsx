import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/components/tabs";
import { useText } from "@/guide/locale.ts";

export default function TabsExample() {
  const t = useText();
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label={t("Campaign", "الحملة")}>
        <TabsTrigger value="overview">{t("Overview", "نظرة عامة")}</TabsTrigger>
        <TabsTrigger value="activity">{t("Activity", "النشاط")}</TabsTrigger>
        <TabsTrigger value="sources">{t("Sources", "المصادر")}</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        {t(
          "Prepare a week of launch posts in English and Arabic.",
          "أنشئ منشورات أسبوع الإطلاق باللغتين العربية والإنجليزية.",
        )}
      </TabsContent>
      <TabsContent value="activity">
        {t(
          "Growth Officer prepared three drafts for review.",
          "أعدّ مدير النمو ثلاث مسودات للمراجعة.",
        )}
      </TabsContent>
      <TabsContent value="sources">
        {t(
          "The agent used the campaign guide and product notes.",
          "استخدم الوكيل دليل الحملة وملاحظات المنتج.",
        )}
      </TabsContent>
    </Tabs>
  );
}
