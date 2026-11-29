"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/site";
import Icon from "./Icon";

/** Copies the company email to the clipboard, with a short confirmation. */
export default function CopyEmailButton() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const label = state === "copied" ? "Copied!" : state === "failed" ? "Copy failed" : "Copy email";

  return (
    <button type="button" className="btn btn--outline-light" onClick={copy}>
      <Icon name={state === "copied" ? "check" : "copy"} size={20} />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
