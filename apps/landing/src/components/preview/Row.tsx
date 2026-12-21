import type { IconName } from "@/data.ts";
import { Icon } from "../Icon";
import { Svg } from "../icon/Svg.tsx";
import { row } from "./styles.ts";

export function Row({ icon, children }: { icon: IconName; children: string }) {
  return (
    <div className={row}>
      <Svg name={icon} />
      {children}
      <Icon name="check" className="ms-auto text-(--status-success)" />
    </div>
  );
}
