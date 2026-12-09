"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Copying failed. Please select the address and copy it.");
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className="button">Copy email</button>
      <p role="status" className="w-full text-sm text-muted">{status}</p>
    </>
  );
}
