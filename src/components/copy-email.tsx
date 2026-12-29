"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied.");
    } catch {
      setMessage("Select the email address to copy it manually.");
    }
  }

  return (
    <div className="email">
      <span>{email}</span>
      <button type="button" onClick={copy}>
        <Copy aria-hidden size={16} /> Copy Email
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
