"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { DISTRICTS } from "../../lib/catalog";
import { when } from "../../lib/format";

export default function ProfilePage() {
  const { data, act, pending } = useFarm();
  const router = useRouter();
  const user = data.user;
  const [password, setPassword] = useState({ current: "", next: "" });
  if (!user) return <Empty title="Profile" body="Sign in to edit your account." href="/login" label="Sign in" />;

  async function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await act("profile.update", Object.fromEntries(form), "Profile saved");
  }

  return (
    <>
      <PageHead kicker="Account" title="Profile and settings" lede={`${user.role} · ${user.email}`} />
      <form className="panel form-grid" onSubmit={save}>
        <label className="field"><span>Name</span><input name="name" defaultValue={user.name} required /></label>
        <label className="field"><span>Mobile</span><input name="phone" defaultValue={user.phone} required /></label>
        <label className="field"><span>District</span>
          <select name="district" defaultValue={user.district}>{DISTRICTS.map((district) => <option key={district}>{district}</option>)}</select>
        </label>
        <label className="field"><span>Village or market</span><input name="village" defaultValue={user.village} /></label>
        <label className="field span-2"><span>About</span><textarea name="bio" defaultValue={user.bio} /></label>
        <button className="btn btn-primary" disabled={pending} type="submit">Save profile</button>
      </form>
      <form className="panel form-grid" style={{ marginTop: 14 }} onSubmit={async (event) => {
        event.preventDefault();
        await act("profile.password", password, "Password updated");
        setPassword({ current: "", next: "" });
      }}>
        <h2 className="field span-2">Password</h2>
        <label className="field"><span>Current</span><input type="password" value={password.current} onChange={(event) => setPassword({ ...password, current: event.target.value })} required /></label>
        <label className="field"><span>New</span><input type="password" value={password.next} onChange={(event) => setPassword({ ...password, next: event.target.value })} required minLength={6} /></label>
        <button className="btn" disabled={pending} type="submit">Update password</button>
      </form>
      <section className="panel" style={{ marginTop: 14 }}>
        <h2>Service requests</h2>
        {data.requests.length === 0 && <p className="muted">No transport, storage, equipment or labour requests yet.</p>}
        {data.requests.map((request) => (
          <div className="list-row" key={request.id}>
            <span><b>{request.serviceName}</b><br /><span className="muted">{request.date} · {request.note}</span></span>
            <span>
              <span className="badge">{request.status}</span>
              {request.status === "open" && <button className="btn btn-small" type="button" onClick={() => act("request.close", { id: request.id }, "Request closed")}>Close</button>}
            </span>
          </div>
        ))}
        <p className="muted">Created {when(user.createdAt)}. Resetting demo data signs everyone out and restores the sample listings.</p>
        <button className="btn btn-danger" type="button" onClick={async () => { await act("demo.reset", {}, "Demo data restored"); router.push("/"); }}>Reset demo data</button>
      </section>
    </>
  );
}
