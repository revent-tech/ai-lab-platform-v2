import { Button } from "@repo/ui/components/button";
import { useState } from "react";
import { agents, type IconName } from "../data";
import { Icon, Svg } from "./Icon";

const row = "flex items-center gap-[13px] border-b border-border py-4";

const copy = "mt-2.5 mb-[18px] text-base";

function Row({ icon, children }: { icon: IconName; children: string }) {
  return (
    <div className={row}>
      <Svg name={icon} />
      {children}
      <Icon name="check" className="ml-auto text-(--status-success)" />
    </div>
  );
}

function Approve() {
  const [approved, setApproved] = useState(false);
  if (approved) return <strong>✓ Sample approved · Nothing published</strong>;
  return (
    <Button size="sm" onClick={() => setApproved(true)}>
      Approve sample <Svg name="check" />
    </Button>
  );
}

/** Sample UI for each of the four "how it works" steps. */
export function Preview({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <>
          <h3>Northwind Trading</h3>
          <Row icon="hr">Team workspace</Row>
          <Row icon="exec">Owner · Lina</Row>
          <Row icon="support">English / العربية</Row>
        </>
      );
    case 1:
      return (
        <>
          <h3>Connected sources</h3>
          <Row icon="sales">Google Analytics</Row>
          <Row icon="search">Search Console</Row>
        </>
      );
    case 2:
      return (
        <>
          <div className={row}>
            <img className="w-12" draggable="false" alt="" src={`/media/${agents[0]?.art}.webp`} />
            Growth Officer
          </div>
          <p className={copy}>
            Draft a launch post for our new Riyadh coffee subscription. Focus on fresh beans and
            home delivery.
          </p>
          <small>English · Social post</small>
        </>
      );
    default:
      return (
        <>
          <h3>Launch post</h3>
          <p className={copy}>
            Freshly roasted in Riyadh, delivered to your door. Pick your favorite beans and we’ll
            bring you a fresh bag every month.
          </p>
          <Approve />
        </>
      );
  }
}
