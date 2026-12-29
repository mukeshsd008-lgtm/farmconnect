"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFarm } from "./FarmProvider";
import { homeFor } from "../lib/format";

const APP_PREFIXES = ["/farmer", "/buyer", "/admin", "/products", "/orders", "/messages", "/assistant", "/soil", "/crops", "/fertilizer", "/pest", "/insights", "/transport", "/storage", "/equipment", "/labour", "/profile", "/notifications"];

function active(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data, ready, error, refresh, act, toast } = useFarm();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const user = data?.user;

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const titles = {
      "/": "Farm Connect 2.0",
      "/about": "About · Farm Connect",
      "/login": "Sign in · Farm Connect",
      "/register": "Create account · Farm Connect",
      "/marketplace": "Marketplace · Farm Connect",
      "/farmer": "Farmer dashboard · Farm Connect",
      "/buyer": "Buyer dashboard · Farm Connect",
      "/admin": "Operations · Farm Connect",
      "/help": "Help · Farm Connect",
    };
    document.title = titles[pathname] || "Farm Connect 2.0";
  }, [pathname]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next === "dark" ? "dark" : "";
    localStorage.setItem("fc-theme", next);
  }

  if (!ready) {
    return (
      <div className="boot">
        <div className="logo-mark">FC</div>
        <h1>Farm Connect</h1>
        <p className="muted">{error || "Opening the Tamil Nadu pilot…"}</p>
        {error && <button className="btn btn-primary" type="button" onClick={() => refresh().catch(() => {})}>Retry</button>}
      </div>
    );
  }

  const unread = (data.notifications || []).filter((item) => !item.read).length;
  const appMode = Boolean(user) && APP_PREFIXES.some((prefix) => active(pathname, prefix));

  async function logout() {
    await act("auth.logout");
    router.push("/");
  }

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="nav">
        <Link href="/" className="logo" aria-label="Farm Connect home">
          <span className="logo-mark">FC</span>
          <span>
            <strong>Farm Connect</strong>
            <em>2.0 · Tamil Nadu</em>
          </span>
        </Link>
        <button className="menu-btn icon-btn" aria-label="Menu" onClick={() => setOpen((value) => !value)}>☰</button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <Link className={active(pathname, "/marketplace") ? "active" : ""} href="/marketplace">Marketplace</Link>
          <div className="drop">
            <button type="button">Services</button>
            <div className="drop-panel">
              <Link href="/transport">Transport</Link>
              <Link href="/storage">Cold storage</Link>
              <Link href="/equipment">Equipment rental</Link>
              <Link href="/labour">Labour crews</Link>
            </div>
          </div>
          <Link className={active(pathname, "/insights") ? "active" : ""} href="/insights">Prices</Link>
          <Link className={active(pathname, "/assistant") ? "active" : ""} href="/assistant">Assistant</Link>
          <Link className={active(pathname, "/about") ? "active" : ""} href="/about">About</Link>
          <Link className={active(pathname, "/help") ? "active" : ""} href="/help">Help</Link>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle colour theme">{theme === "dark" ? "☀" : "☾"}</button>
          {user ? (
            <>
              <Link href="/notifications" className="icon-btn" aria-label="Notifications">
                ✶
                {unread > 0 && <span className="bell-count">{unread}</span>}
              </Link>
              <Link href={homeFor(user.role)} className="account">
                <span className="avatar">{user.name.slice(0, 1)}</span>
                <span>{user.name.split(" ")[0]}</span>
              </Link>
              <button className="btn btn-small" type="button" onClick={logout}>Sign out</button>
            </>
          ) : (
            <>
              <Link className="btn btn-small" href="/login">Sign in</Link>
              <Link className="btn btn-primary btn-small" href="/register">Join</Link>
            </>
          )}
        </div>
      </header>
      {appMode ? (
        <div className="app-frame">
          <aside className="sidebar">
            <div className="side-label">{user.role}</div>
            <Link className={active(pathname, homeFor(user.role)) ? "active" : ""} href={homeFor(user.role)}>Overview</Link>
            {user.role === "farmer" && <Link className={active(pathname, "/products") ? "active" : ""} href="/products">My products</Link>}
            {user.role !== "admin" && <Link className={active(pathname, "/marketplace") ? "active" : ""} href="/marketplace">Marketplace</Link>}
            <Link className={active(pathname, "/orders") ? "active" : ""} href="/orders">Orders</Link>
            <Link className={active(pathname, "/messages") ? "active" : ""} href="/messages">Messages</Link>
            <Link className={active(pathname, "/insights") ? "active" : ""} href="/insights">Prices</Link>
            <Link className={active(pathname, "/assistant") ? "active" : ""} href="/assistant">Assistant</Link>
            <Link className={active(pathname, "/soil") ? "active" : ""} href="/soil">Soil</Link>
            <Link className={active(pathname, "/crops") ? "active" : ""} href="/crops">Crops</Link>
            <Link className={active(pathname, "/fertilizer") ? "active" : ""} href="/fertilizer">Fertilizer</Link>
            <Link className={active(pathname, "/pest") ? "active" : ""} href="/pest">Pests</Link>
            <Link href="/transport">Transport</Link>
            <Link href="/storage">Storage</Link>
            <Link href="/equipment">Equipment</Link>
            <Link href="/labour">Labour</Link>
            <Link className={active(pathname, "/profile") ? "active" : ""} href="/profile">Profile</Link>
          </aside>
          <div id="content">{children}</div>
        </div>
      ) : (
        <main id="content" className="main">{children}</main>
      )}
      {!appMode && (
        <footer className="footer">
          <div className="footer-grid">
            <div>
              <div className="logo"><span className="logo-mark">FC</span><strong>Farm Connect 2.0</strong></div>
              <p className="muted">A Tamil Nadu pilot for direct farm trade, fewer wasted loads, and services a farmer can book without a chain of brokers.</p>
            </div>
            <div>
              <strong>Trade</strong>
              <Link href="/marketplace">Marketplace</Link>
              <Link href="/insights">Price board</Link>
              <Link href="/orders">Orders</Link>
            </div>
            <div>
              <strong>Services</strong>
              <Link href="/transport">Transport</Link>
              <Link href="/storage">Cold storage</Link>
              <Link href="/equipment">Equipment</Link>
              <Link href="/labour">Labour</Link>
            </div>
            <div>
              <strong>Guidance</strong>
              <Link href="/assistant">Assistant</Link>
              <Link href="/soil">Soil</Link>
              <Link href="/pest">Pests</Link>
              <Link href="/help">Help</Link>
            </div>
          </div>
          <div className="main"><small>Demo authentication and recorded payments stay on this machine. No bank debit is made.</small></div>
        </footer>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}

export function PageHead({ kicker, title, lede, actions }) {
  return (
    <header className="page-head">
      <div>
        {kicker && <div className="kicker">{kicker}</div>}
        <h1>{title}</h1>
        {lede && <p>{lede}</p>}
      </div>
      {actions}
    </header>
  );
}

export function Empty({ title, body, href, label }) {
  return (
    <div className="empty panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && <Link className="btn btn-primary" href={href}>{label}</Link>}
    </div>
  );
}

export function Disclaimer() {
  return (
    <p className="notice">
      Guidance only. Confirm fertilizer, spray and irrigation decisions with a soil health card, the block agriculture office, or a Krishi Vigyan Kendra. Farm Connect does not replace a field diagnosis and does not prescribe a dose.
    </p>
  );
}
