import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty">
      <h1>That page is not on the map.</h1>
      <p className="muted">The link may be old. The marketplace is a safe place to start again.</p>
      <Link className="btn btn-primary" href="/marketplace">Go to the marketplace</Link>
    </div>
  );
}
