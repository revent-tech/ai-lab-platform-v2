import { useEffect, useState } from "react";
import { AppDialog } from "@/components/dialog/AppDialog.tsx";
import type { DialogState } from "@/components/dialog/types.ts";
import { OPEN_TOUR, wrap, type Base } from "./wrap.tsx";

export default function TourDialogIsland(p: Base) {
  const [dialog, setDialog] = useState<DialogState>(null);
  useEffect(() => {
    const open = () => setDialog({ kind: "tour", step: 0 });
    window.addEventListener(OPEN_TOUR, open);
    return () => window.removeEventListener(OPEN_TOUR, open);
  }, []);
  return wrap(p, <AppDialog content={dialog} onChange={setDialog} />);
}
