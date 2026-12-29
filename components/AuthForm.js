"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DISTRICTS } from "../lib/catalog";
import { homeFor } from "../lib/format";
import { useFarm } from "./FarmProvider";

const EMPTY = { name: "", email: "", password: "", role: "farmer", phone: "", district: "Thanjavur", village: "" };

export function AuthForm({ mode }) {
  const { act, pending } = useFarm();
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const login = mode === "login";

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const state = await act(login ? "auth.login" : "auth.register", form, login ? "Signed in" : "Account created");
      router.push(homeFor(state.user.role));
    } catch (reason) {
      setError(reason.message);
    }
  }

  return (
    <div className="split">
      <form className="panel form-grid" onSubmit={submit}>
        <div className="field span-2">
          <div className="kicker">{login ? "Welcome back" : "Create an account"}</div>
          <h1>{login ? "Sign in" : "Join the pilot"}</h1>
        </div>
        {!login && (
          <>
            <label className="field"><span>Name</span><input value={form.name} onChange={(event) => set("name", event.target.value)} required /></label>
            <div className="field">
              <span>I am a</span>
              <div className="role-switch">
                {["farmer", "buyer"].map((role) => (
                  <button type="button" key={role} className={form.role === role ? "chip on" : "chip"} onClick={() => set("role", role)}>{role}</button>
                ))}
              </div>
            </div>
          </>
        )}
        <label className="field span-2"><span>Email</span><input type="email" value={form.email} onChange={(event) => set("email", event.target.value)} required /></label>
        <label className="field span-2"><span>Password</span><input type="password" value={form.password} onChange={(event) => set("password", event.target.value)} required minLength={login ? 1 : 6} /></label>
        {!login && (
          <>
            <label className="field"><span>Mobile</span><input value={form.phone} onChange={(event) => set("phone", event.target.value)} required placeholder="10-digit mobile" /></label>
            <label className="field">
              <span>District</span>
              <select value={form.district} onChange={(event) => set("district", event.target.value)}>
                {DISTRICTS.map((district) => <option key={district}>{district}</option>)}
              </select>
            </label>
            <label className="field span-2"><span>Village or market</span><input value={form.village} onChange={(event) => set("village", event.target.value)} /></label>
          </>
        )}
        {error && <p className="field span-2" style={{ color: "var(--danger)" }}>{error}</p>}
        <div className="field span-2">
          <button className="btn btn-primary" disabled={pending} type="submit">{login ? "Sign in" : "Create account"}</button>
          <p className="muted">{login ? <Link href="/register">Need an account?</Link> : <Link href="/login">Already registered?</Link>}</p>
        </div>
      </form>
      <aside className="panel">
        <div className="kicker">Demo desk</div>
        <h2>Open a ready account</h2>
        <div className="list">
          <button type="button" className="list-row" onClick={() => setForm({ ...EMPTY, email: "farmer@farmconnect.in", password: "farm123" })}><span>Selvam, farmer<br /><b>farmer@farmconnect.in</b></span><span>farm123</span></button>
          <button type="button" className="list-row" onClick={() => setForm({ ...EMPTY, email: "buyer@farmconnect.in", password: "buy123" })}><span>Anitha, buyer<br /><b>buyer@farmconnect.in</b></span><span>buy123</span></button>
          <button type="button" className="list-row" onClick={() => setForm({ ...EMPTY, email: "admin@farmconnect.in", password: "admin123" })}><span>Operations<br /><b>admin@farmconnect.in</b></span><span>admin123</span></button>
        </div>
        <p className="muted">Accounts live in a file on this computer. Reset them any time from profile settings.</p>
      </aside>
    </div>
  );
}
