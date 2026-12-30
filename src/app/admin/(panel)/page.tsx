import Link from "next/link";
import { query } from "@/server/db";
import { STATUSES, PLATFORMS } from "@/lib/options";

export default async function Stats() {
  const [byStatus, byPlatform, [totals]] = await Promise.all([
    query<{ k: string; n: number }>("SELECT status k, count(*)::int n FROM inquiries GROUP BY status"),
    query<{ k: string; n: number }>("SELECT platform k, count(*)::int n FROM inquiries GROUP BY platform"),
    query<{ total: number; month: number }>("SELECT count(*)::int AS total, (count(*) FILTER (WHERE created_at > now() - interval '30 days'))::int AS month FROM inquiries"),
  ]);
  const get = (rows: { k: string; n: number }[], k: string) => rows.find((r) => r.k === k)?.n ?? 0;
  const max = Math.max(1, ...byPlatform.map((r) => r.n));
  return (
    <>
      <h1 className="text-2xl font-extrabold">Inquiry statistics</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[["All inquiries", totals.total], ["Last 30 days", totals.month], ...STATUSES.map((s) => [s, get(byStatus, s)])].map(([label, n]) => (
          <div key={label} className="card !p-5"><p className="text-sm capitalize text-muted">{label}</p><p className="mt-1 text-3xl font-extrabold">{n}</p></div>
        ))}
      </div>
      <div className="card mt-6">
        <h2 className="font-bold">By platform</h2>
        {PLATFORMS.map((p) => (
          <div key={p} className="mt-3 grid grid-cols-[5rem_1fr_2rem] items-center gap-3 text-sm">
            <span>{p}</span>
            <span className="h-2 rounded-full bg-bg"><span className="block h-full rounded-full bg-accent" style={{ width: `${(get(byPlatform, p) / max) * 100}%` }} /></span>
            <span className="text-right">{get(byPlatform, p)}</span>
          </div>
        ))}
      </div>
      <Link href="/admin/inquiries" className="btn-primary mt-6">View inquiries</Link>
    </>
  );
}
