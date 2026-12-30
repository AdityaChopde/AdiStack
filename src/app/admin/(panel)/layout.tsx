import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/server/auth";
import { SignOut } from "@/components/admin/SignOut";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const nav = [["", "Statistics"], ["inquiries", "Inquiries"], ["projects", "Projects"], ["services", "Services"], ["technologies", "Technologies"], ["testimonials", "Testimonials"], ["posts", "Blog articles"], ["settings", "Website content"]];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-line bg-surface p-4 lg:border-r">
        <p className="px-3 font-display text-lg font-extrabold">Admin panel</p>
        <p className="truncate px-3 text-xs text-muted">{admin.email}</p>
        <nav aria-label="Admin" className="mt-4 flex gap-1 overflow-x-auto lg:flex-col">
          {nav.map(([h, l]) => <Link key={h} href={`/admin/${h}`} className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-bg hover:text-accent">{l}</Link>)}
        </nav>
        <div className="mt-4 flex gap-2 lg:flex-col"><Link href="/" className="btn-ghost !py-2">View website</Link><SignOut /></div>
      </aside>
      <main className="min-w-0 p-5 sm:p-8">{children}</main>
    </div>
  );
}
