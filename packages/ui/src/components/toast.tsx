import { XIcon } from "lucide-react";
import { Toast as ToastPrimitive } from "radix-ui";
import * as React from "react";

import { alertVariants, type AlertTone } from "@repo/ui/components/alert";
import { cn } from "@repo/ui/lib/utils";

type ToastMessage = { id: number; message: React.ReactNode; tone: AlertTone; open: boolean };

const ToastContext = React.createContext<
  ((message: React.ReactNode, tone?: AlertTone) => void) | null
>(null);

/**
 * Wrap the app once, then call `useToast()` anywhere inside. A toast leaves after six seconds,
 * waiting while it is hovered or focused. Use an `Alert` for anything the reader must act on.
 */
function ToastProvider({
  children,
  label = "Notifications",
  dismissLabel = "Dismiss",
}: {
  children: React.ReactNode;
  /** Screen-reader text, for localized pages. */
  label?: string;
  dismissLabel?: string;
}) {
  const [toast, setToast] = React.useState<ToastMessage | null>(null);
  const nextId = React.useRef(0);

  const show = React.useCallback((message: React.ReactNode, tone: AlertTone = "success") => {
    nextId.current += 1;
    setToast({ id: nextId.current, message, tone, open: true });
  }, []);

  return (
    <ToastContext.Provider value={show}>
      <ToastPrimitive.Provider label={label} duration={6000}>
        {children}
        {toast && (
          <ToastPrimitive.Root
            key={toast.id}
            data-slot="toast"
            open={toast.open}
            onOpenChange={(open) => setToast((t) => t && { ...t, open })}
            className={cn(
              alertVariants({ tone: toast.tone }),
              "shadow-[0_18px_60px_rgb(11_12_26/.2)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4",
            )}
          >
            <ToastPrimitive.Description>{toast.message}</ToastPrimitive.Description>
            <ToastPrimitive.Close
              aria-label={dismissLabel}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full outline-none hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <XIcon className="size-4" />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        )}
        <ToastPrimitive.Viewport className="fixed end-5 bottom-[22px] z-[99] w-[min(385px,calc(100vw-40px))] outline-none" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/** Returns a function that shows a message, replacing the one on screen. */
function useToast() {
  const show = React.useContext(ToastContext);
  if (!show) throw new Error("useToast needs a ToastProvider above it.");
  return show;
}

export { ToastProvider, useToast };
