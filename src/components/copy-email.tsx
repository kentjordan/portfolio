"use client";
import { useEffect, useRef, useState } from "react";
import { email } from "@/lib/contact";

const labels = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn’t copy",
};

/** Copies the email address and says so for two seconds. */
export default function CopyEmail() {
  const [status, setStatus] = useState<keyof typeof labels>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let result: keyof typeof labels = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      result = "failed"; // no permission, or the page isn't on https
    }
    setStatus(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button
      type='button'
      onClick={copy}
      className='btn min-w-32 bg-night-button px-[22px] text-paper'>
      <span aria-live='polite'>
        {/* The key restarts the swap when the label changes. */}
        <span key={status} className={status === "idle" ? "" : "swap"}>
          {labels[status]}
        </span>
      </span>
    </button>
  );
}
