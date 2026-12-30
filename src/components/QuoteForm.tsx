"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { BUDGETS, PLATFORMS, PROJECT_TYPES, TIMELINES } from "@/lib/options";
import { inquirySchema } from "@/lib/validation";

type Errors = Record<string, string>;

export function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const check = inquirySchema.safeParse(data);
    const found: Errors = check.success ? {} : Object.fromEntries(check.error.issues.map((i) => [String(i.path[0]), i.message]));
    setErrors(found);
    setMessage("");
    if (!check.success) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json();
      if (!res.ok) { setErrors(out.fields ?? {}); setMessage(out.error); setState("idle"); return; }
      setState("done");
    } catch {
      setMessage("Network error. Check your connection and try again. Your details are still in the form.");
      setState("idle");
    }
  }

  if (state === "done")
    return (
      <div role="status" className="card text-center !p-12">
        <CheckCircle2 className="mx-auto text-accent" size={52} />
        <h2 className="mt-4 text-2xl font-bold">Request received</h2>
        <p className="mt-2 text-muted">Thank you. We will review your project and get back to you.</p>
        <button className="btn-ghost mt-6" onClick={() => setState("idle")}>Send another request</button>
      </div>
    );

  const props = (name: string) => ({ id: name, name, className: "field", "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const wrap = (name: string, label: string, child: React.ReactNode, full = false) => (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">{label}</label>
      {child}
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-xs text-red-300">{errors[name]}</p>}
    </div>
  );
  const select = (name: string, options: readonly string[]) => (
    <select {...props(name)} defaultValue=""><option value="" disabled>Select…</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-5 sm:grid-cols-2 sm:!p-9">
      {wrap("full_name", "Full name", <input {...props("full_name")} autoComplete="name" />)}
      {wrap("email", "Email address", <input {...props("email")} type="email" autoComplete="email" />)}
      {wrap("phone", "Phone / WhatsApp", <input {...props("phone")} type="tel" autoComplete="tel" placeholder="+91 …" />)}
      {wrap("company", "Company name (optional)", <input {...props("company")} autoComplete="organization" />)}
      {wrap("project_type", "Project type", select("project_type", PROJECT_TYPES))}
      {wrap("platform", "Platform", select("platform", PLATFORMS))}
      {wrap("budget", "Estimated budget", select("budget", BUDGETS))}
      {wrap("timeline", "Expected timeline", select("timeline", TIMELINES))}
      {wrap("description", "Project description", <textarea {...props("description")} rows={6} maxLength={4000} placeholder="What should it do, and who will use it?" />, true)}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <div className="sm:col-span-2">
        {message && <p role="alert" className="mb-4 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">{message}</p>}
        <button className="btn-primary w-full" disabled={state === "sending"}>
          {state === "sending" && <Loader2 className="animate-spin" size={18} />}
          {state === "sending" ? "Submitting…" : "Submit Project Request"}
        </button>
        <p className="mt-3 text-center text-xs text-muted">We use these details only to respond to your request. <a href="/privacy" className="underline">Privacy</a></p>
      </div>
    </form>
  );
}
