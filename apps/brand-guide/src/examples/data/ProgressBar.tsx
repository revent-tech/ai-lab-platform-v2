import { Button } from "@repo/ui/components/button";
import { Progress } from "@repo/ui/components/progress";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function ProgressBar() {
  const t = useText();
  const [value, setValue] = useState(50);
  return (
    <div className="grid gap-3.5">
      <div className="flex justify-between">
        <b id="import-progress" className="font-semibold">
          {t("Import progress", "تقدم الاستيراد")}
        </b>
        <output className="tabular-nums">{value}%</output>
      </div>
      <Progress value={value} aria-labelledby="import-progress" />
      <div className="flex gap-2.5">
        <Button
          size="sm"
          variant="outline"
          disabled={value === 0}
          onClick={() => setValue((v) => v - 10)}
        >
          <bdi>− 10%</bdi>
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={value === 100}
          onClick={() => setValue((v) => v + 10)}
        >
          <bdi>+ 10%</bdi>
        </Button>
      </div>
    </div>
  );
}
