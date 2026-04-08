import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function CodeBlock({
  label,
  language,
  code,
}: {
  label?: string;
  language?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
        <div className="flex items-center gap-2 text-xs">
          {label ? <span className="text-zinc-200">{label}</span> : null}
          {language ? <span className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-400">{language}</span> : null}
        </div>
        <Button size="sm" variant="ghost" onClick={handleCopy} className="h-7">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-6 text-zinc-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}
