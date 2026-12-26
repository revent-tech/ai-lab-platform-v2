import { Button } from "@repo/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@repo/ui/components/dropdown-menu";
import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function DropdownMenuExample() {
  const t = useText();
  const [team, setTeam] = useState("");
  const teams = [
    ["marketing", t("Marketing", "التسويق")],
    ["sales", t("Sales", "المبيعات")],
    ["operations", t("Operations", "العمليات")],
  ] as const;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline">
          {teams.find(([id]) => id === team)?.[1] ?? t("Choose a team", "اختر فريقًا")}
          <ChevronDownIcon className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={team} onValueChange={setTeam}>
          {teams.map(([id, name]) => (
            <DropdownMenuRadioItem key={id} value={id}>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
