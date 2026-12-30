"use client";

export function SignOut() {
  return (
    <button className="btn-ghost !py-2" onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); window.location.assign("/admin/login"); }}>
      Sign out
    </button>
  );
}
