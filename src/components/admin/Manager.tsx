"use client";
import { useCallback, useEffect, useState } from "react";
import { STATUSES } from "@/lib/options";
import { resources, type Field } from "./config";

type Row = Record<string, any>;

async function api(url: string, method = "GET", body?: unknown) {
  const form = body instanceof FormData;
  const res = await fetch(url, { method, headers: body && !form ? { "Content-Type": "application/json" } : undefined, body: form ? body : body ? JSON.stringify(body) : undefined });
  if (res.status === 401) window.location.assign("/admin/login");
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error || "Request failed");
  return out;
}

function useRows(name: string) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => api(`/api/admin/${name}`).then(setRows).catch((e) => setError(e.message)), [name]);
  useEffect(() => { load(); }, [load]);
  return { rows, error, setError, load };
}

const Alert = ({ text }: { text: string }) => text ? <p role="alert" className="mt-4 rounded-xl bg-red-400/10 p-3 text-sm text-red-200">{text}</p> : null;

export function Manager({ name }: { name: keyof typeof resources }) {
  const cfg = resources[name];
  const fields = cfg.fields as Field[];
  const { rows, error, setError, load } = useRows(name);
  const [edit, setEdit] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = () => Object.fromEntries(fields.map((f) => [f.key,
    f.type === "bool" ? f.key === "published" : f.type === "number" ? (f.key === "rating" ? 5 : 0) : f.type === "select" ? f.options![0] : ""]));
  const open = (r: Row) => { setError(""); setEdit({ ...r, ...Object.fromEntries(fields.filter((f) => f.type === "list").map((f) => [f.key, Array.isArray(r[f.key]) ? r[f.key].join(", ") : r[f.key]])) }); };
  const set = (k: string, v: unknown) => setEdit((e) => ({ ...e, [k]: v }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const data = Object.fromEntries(fields.map((f) => [f.key, f.type === "list" ? String(edit![f.key]).split(",").map((s) => s.trim()).filter(Boolean) : edit![f.key]]));
    try {
      await api(`/api/admin/${name}${edit!.id ? `/${edit!.id}` : ""}`, edit!.id ? "PUT" : "POST", data);
      setEdit(null); await load();
    } catch (err) { setError((err as Error).message); }
    setBusy(false);
  }

  async function remove(r: Row) {
    if (!window.confirm(`Delete “${r[cfg.label]}”? This cannot be undone.`)) return;
    try { await api(`/api/admin/${name}/${r.id}`, "DELETE"); await load(); } catch (err) { setError((err as Error).message); }
  }

  async function upload(key: string, file?: File) {
    if (!file) return;
    const body = new FormData();
    body.set("file", file);
    setBusy(true); setError("");
    try { set(key, (await api("/api/upload", "POST", body)).url); } catch (err) { setError((err as Error).message); }
    setBusy(false);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">{cfg.title}</h1>
        {!edit && <button className="btn-primary" onClick={() => open(blank())}>Add new</button>}
      </div>
      <Alert text={error} />
      {edit ? (
        <form onSubmit={save} className="card mt-6 max-w-3xl space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              {f.type === "bool" ? (
                <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" className="size-4 accent-accent" checked={!!edit[f.key]} onChange={(e) => set(f.key, e.target.checked)} />{f.label}</label>
              ) : (
                <label className="block text-sm font-semibold">{f.label}
                  {f.type === "textarea" ? <textarea name={f.key} className="field mt-2" rows={f.key === "body" ? 12 : 3} value={edit[f.key]} onChange={(e) => set(f.key, e.target.value)} />
                    : f.type === "select" ? <select name={f.key} className="field mt-2" value={edit[f.key]} onChange={(e) => set(f.key, e.target.value)}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                    : <input name={f.key} className="field mt-2" type={f.type === "number" ? "number" : "text"} value={edit[f.key]} onChange={(e) => set(f.key, e.target.value)} />}
                </label>
              )}
              {f.type === "image" && (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <input type="file" aria-label="Upload image" accept="image/png,image/jpeg,image/webp" className="text-sm text-muted" onChange={(e) => upload(f.key, e.target.files?.[0])} />
                  {edit[f.key] && <img src={edit[f.key]} alt="Preview" className="h-20 rounded-lg" />}
                </div>
              )}
            </div>
          ))}
          <Alert text={error} />
          <div className="flex gap-3"><button className="btn-primary" disabled={busy}>{busy ? "Working…" : "Save"}</button><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div>
        </form>
      ) : rows === null ? <p className="mt-6 text-muted" role="status">Loading…</p> : (
        <ul className="mt-6 space-y-2">
          {rows.length === 0 && <li className="card text-muted">Nothing here yet.</li>}
          {rows.map((r) => (
            <li key={r.id} className="card flex flex-wrap items-center justify-between gap-3 !rounded-2xl !p-4">
              <span className="font-semibold">{r[cfg.label]} {r.published === false && <span className="chip ml-2">Draft</span>}</span>
              <span className="flex gap-2">
                <button className="btn-ghost !px-4 !py-2" onClick={() => open(r)} aria-label={`Edit ${r[cfg.label]}`}>Edit</button>
                <button className="btn-ghost !px-4 !py-2 !text-red-300" onClick={() => remove(r)} aria-label={`Delete ${r[cfg.label]}`}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Inquiries() {
  const { rows, error, setError, load } = useRows("inquiries");
  const [filter, setFilter] = useState("all");
  const update = async (r: Row, patch: Row) => {
    setError("");
    try { await api(`/api/admin/inquiries/${r.id}`, "PUT", { status: r.status, notes: r.notes, ...patch }); await load(); }
    catch (e) { setError((e as Error).message); }
  };
  const shown = (rows ?? []).filter((r) => filter === "all" || r.status === filter);
  return (
    <>
      <h1 className="text-2xl font-extrabold">Client inquiries</h1>
      <div className="mt-4 flex flex-wrap gap-2">{["all", ...STATUSES].map((s) => <button key={s} className="chip-btn capitalize" aria-pressed={filter === s} onClick={() => setFilter(s)}>{s}</button>)}</div>
      <Alert text={error} />
      {rows === null ? <p className="mt-6 text-muted" role="status">Loading…</p> : shown.length === 0 ? <p className="card mt-6 text-muted">No inquiries here.</p> : shown.map((r) => (
        <article key={r.id} className="card mt-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">{r.full_name} <span className="text-sm font-normal text-muted">{r.company}</span></h2>
              <p className="text-sm"><a className="text-accent" href={`mailto:${r.email}`}>{r.email}</a> · <a className="text-accent" href={`tel:${r.phone.replace(/[^+\d]/g, "")}`}>{r.phone}</a></p>
              <p className="text-xs text-muted">{new Date(r.created_at).toLocaleString()} · Email notification: {r.email_status}</p>
            </div>
            <label className="text-xs font-semibold">Status
              <select className="field mt-1 !py-2 capitalize" value={r.status} onChange={(e) => update(r, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">{[r.project_type, r.platform, r.budget, r.timeline].map((v, i) => <li key={i} className="chip">{v}</li>)}</ul>
          <p className="mt-3 whitespace-pre-wrap text-sm">{r.description}</p>
          <label className="mt-4 block text-xs font-semibold">Private notes (saved when you leave the box)
            <textarea className="field mt-1" rows={2} defaultValue={r.notes} onBlur={(e) => e.target.value !== r.notes && update(r, { notes: e.target.value })} />
          </label>
          <button className="mt-3 cursor-pointer text-xs text-red-300" onClick={async () => {
            if (!window.confirm(`Delete the inquiry from ${r.full_name}?`)) return;
            try { await api(`/api/admin/inquiries/${r.id}`, "DELETE"); await load(); } catch (e) { setError((e as Error).message); }
          }}>Delete inquiry</button>
        </article>
      ))}
    </>
  );
}

export function SettingsForm() {
  const { rows, error, setError } = useRows("settings");
  const [saved, setSaved] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setSaved("");
    try { await api("/api/admin/settings", "POST", Object.fromEntries(new FormData(e.currentTarget))); setSaved("Saved. The website is updated."); }
    catch (err) { setError((err as Error).message); }
  }
  return (
    <>
      <h1 className="text-2xl font-extrabold">Website content</h1>
      <p className="mt-2 text-sm text-muted">WhatsApp number: include the country code. The chat button appears once it is filled in.</p>
      {rows === null ? <p className="mt-6 text-muted" role="status">Loading…</p> : (
        <form onSubmit={save} className="card mt-6 max-w-3xl space-y-4">
          {rows.map((r) => (
            <label key={r.key} className="block text-sm font-semibold capitalize">{r.key.replace(/_/g, " ")}
              {r.value.length > 70 ? <textarea className="field mt-2 font-normal" name={r.key} rows={3} defaultValue={r.value} /> : <input className="field mt-2 font-normal" name={r.key} defaultValue={r.value} />}
            </label>
          ))}
          <button className="btn-primary">Save changes</button>
          <p role="status" className="text-sm text-emerald-300">{saved}</p>
          <Alert text={error} />
        </form>
      )}
    </>
  );
}
