import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="gradient-text text-7xl font-extrabold">404</p>
        <h1 className="mt-3 text-2xl font-bold">This page does not exist</h1>
        <Link href="/" className="btn-primary mt-6">Back to home</Link>
      </div>
    </div>
  );
}
