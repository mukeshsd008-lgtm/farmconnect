"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFarm } from "./FarmProvider";
import { PageHead } from "./Shell";
import { SERVICE_COPY } from "../lib/catalog";
import { inr } from "../lib/format";

export function ServiceBoard({ type }) {
  const copy = SERVICE_COPY[type];
  const { data, act, pending } = useFarm();
  const router = useRouter();
  const [district, setDistrict] = useState("All");
  const [active, setActive] = useState(null);
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const items = data.services.filter((item) => item.type === type && (district === "All" || item.district === district));
  const districts = ["All", ...new Set(data.services.filter((item) => item.type === type).map((item) => item.district))];

  async function submit(event) {
    event.preventDefault();
    if (!data.user) {
      router.push("/login");
      return;
    }
    await act("request.create", { serviceType: type, serviceId: active.id, date, note }, "Request recorded");
    setActive(null);
    setNote("");
  }

  return (
    <>
      <PageHead kicker={copy.kicker} title={copy.title} lede={copy.lede} />
      <div className="filters">
        <select value={district} onChange={(event) => setDistrict(event.target.value)} aria-label="District">
          {districts.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="map-grid" style={{ marginBottom: 16 }}>
        {districts.filter((item) => item !== "All").map((item) => (
          <button type="button" key={item} className={district === item ? "chip on" : "chip"} onClick={() => setDistrict(item)}>{item}</button>
        ))}
      </div>
      <div className="card-grid">
        {items.map((item) => (
          <article key={item.id} className="card">
            <span className="badge">{item.district}</span>
            <h3>{item.name}</h3>
            <p className="muted">{item.summary}</p>
            <div className="price">{inr(item.rate)} <span className="muted">{item.rateLabel}</span></div>
            <div className="chips">{item.tags.map((tag) => <span key={tag} className="badge muted">{tag}</span>)}</div>
            <div className="list">
              {item.meta.map(([label, value]) => <div className="list-row" key={label}><span className="muted">{label}</span><b>{value}</b></div>)}
            </div>
            <p className="muted">Phone {item.phone}</p>
            <button className="btn btn-primary" type="button" onClick={() => setActive(item)}>Request</button>
          </article>
        ))}
      </div>
      {active && (
        <form className="panel" style={{ marginTop: 16 }} onSubmit={submit}>
          <h3>Request {active.name}</h3>
          <div className="form-grid">
            <label className="field"><span>Date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label>
            <label className="field"><span>Note</span><input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Quantity, village, loading time" /></label>
          </div>
          <div className="row">
            <button className="btn btn-primary" disabled={pending} type="submit">Send request</button>
            <button className="btn" type="button" onClick={() => setActive(null)}>Cancel</button>
          </div>
        </form>
      )}
    </>
  );
}
