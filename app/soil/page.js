"use client";

import { useState } from "react";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Disclaimer } from "../../components/Shell";
import { DISTRICTS } from "../../lib/catalog";
import { analyzeSoil } from "../../lib/advisory";

export default function SoilPage() {
  const { data } = useFarm();
  const [form, setForm] = useState({ ph: "6.8", n: "240", p: "12", k: "140", crop: "Paddy", district: data.user?.district || "Thanjavur" });
  const [notes, setNotes] = useState(null);

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <PageHead kicker="Soil" title="Read a soil test" lede="Enter the numbers from a soil health card. The reading uses common Indian low-band thresholds, then points you back to a local officer." />
      <Disclaimer />
      <form className="panel form-grid" onSubmit={(event) => { event.preventDefault(); setNotes(analyzeSoil(form)); }}>
        <label className="field"><span>pH</span><input type="number" step="0.1" min="3" max="10" value={form.ph} onChange={(event) => set("ph", event.target.value)} required /></label>
        <label className="field"><span>Nitrogen (kg/ha)</span><input type="number" value={form.n} onChange={(event) => set("n", event.target.value)} required /></label>
        <label className="field"><span>Phosphorus (kg/ha)</span><input type="number" value={form.p} onChange={(event) => set("p", event.target.value)} required /></label>
        <label className="field"><span>Potassium (kg/ha)</span><input type="number" value={form.k} onChange={(event) => set("k", event.target.value)} required /></label>
        <label className="field"><span>Crop in mind</span><input value={form.crop} onChange={(event) => set("crop", event.target.value)} /></label>
        <label className="field"><span>District</span><select value={form.district} onChange={(event) => set("district", event.target.value)}>{DISTRICTS.map((district) => <option key={district}>{district}</option>)}</select></label>
        <button className="btn btn-primary" type="submit">Read the card</button>
      </form>
      {notes && (
        <div className="list" style={{ marginTop: 14 }}>
          {notes.map((note) => <article key={note} className="panel">{note}</article>)}
        </div>
      )}
    </>
  );
}
