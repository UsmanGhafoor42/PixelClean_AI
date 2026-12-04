"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const payload = (await response.json()) as { error?: string; ok?: boolean };

      if (!response.ok) {
        setState("error");
        setMessage(payload.error || "Could not send your message.");
        return;
      }

      setState("success");
      setMessage("Thanks — your message was received. We will reply by email.");
      form.reset();
    } catch {
      setState("error");
      setMessage(
        `Something went wrong. Email us directly at ${siteConfig.contactEmail}.`,
      );
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="grid gap-2 text-sm font-semibold text-foreground">
        Name
        <input
          name="name"
          required
          maxLength={80}
          className="h-11 rounded-md border border-input bg-background px-3 font-normal shadow-sm"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-foreground">
        Email
        <input
          name="email"
          type="email"
          required
          maxLength={120}
          className="h-11 rounded-md border border-input bg-background px-3 font-normal shadow-sm"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-foreground">
        Subject
        <input
          name="subject"
          required
          maxLength={120}
          className="h-11 rounded-md border border-input bg-background px-3 font-normal shadow-sm"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-foreground">
        Message
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={6}
          className="rounded-md border border-input bg-background px-3 py-3 font-normal shadow-sm"
        />
      </label>
      <Button type="submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending..." : "Send message"}
      </Button>
      {message ? (
        <p
          className={
            state === "error"
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
