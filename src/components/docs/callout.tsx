import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutType = "note" | "tip" | "warning";

const styles: Record<CalloutType, string> = {
  note: "border-sky-500/30 bg-sky-500/10 text-sky-100",
  tip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-100",
  warning: "border-amber-500/40 bg-amber-500/10 text-amber-100",
};

const icons = {
  note: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
} as const;

export function Callout({
  type,
  title,
  children,
}: {
  type: CalloutType;
  title: string;
  children: ReactNode;
}) {
  const Icon = icons[type];
  return (
    <div className={cn("rounded-xl border p-4", styles[type])}>
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Icon className="h-4 w-4" />
        {title}
      </div>
      <div className="text-sm/6 opacity-95">{children}</div>
    </div>
  );
}
