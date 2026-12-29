"use client";

import { useState } from "react";
import { PageHead, Disclaimer } from "../../components/Shell";
import { recommendFertilizer } from "../../lib/advisory";

const CROPS = ["Paddy", "Banana", "Turmeric", "Tomato", "Millets", "Coconut"];

export default function FertilizerPage() {
  const [form, setForm] = useState({ crop: "Paddy", ph: "6.8", n: "240", p: "12", k: "140" });
  const [result, setResult] = useState(null);

  return (
    <>
      <PageHead kicker="Nutrition" title="Fertilizer timing" lede="Stage-wise splits for common Tamil Nadu crops. Numbers from your soil card adjust the note. This is not a bag-count prescription." />
      <Disclaimer />
      <form className="panel form-grid" onSubmit={(event) => { event.preventDefault(); setResult(recommendFertilizer(form)); }}>
        <label className="field"><span>Crop</span><select value={form.crop} onChange={(event) => setForm({ ...form, crop: event.target.value })}>{CROPS.map((crop) => <option key={crop}>{crop}</option>)}</select></label>
        <label className="field"><span>pH</span><input value={form.ph} onChange={(event) => setForm({ ...form, ph: event.target.value })} /></label>
        <label className="field"><span>N kg/ha</span><input value={form.n} onChange={(event) => setForm({ ...form, n: event.target.value })} /></label>
        <label className="field"><span>P kg/ha</span><input value={form.p} onChange={(event) => setForm({ ...form, p: event.target.value })} /></label>
        <label className="field"><span>K kg/ha</span><input value={form.k} onChange={(event) => setForm({ ...form, k: event.target.value })} /></label>
        <button className="btn btn-primary" type="submit">Show the split</button>
      </form>
      {result && (
        <div className="split" style={{ marginTop: 14 }}>
          <div className="list">
            {result.schedule.map(([stage, text]) => (
              <article key={stage} className="panel"><h3>{stage}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="panel">
            <h3>Soil note</h3>
            {result.soil.map((note) => <p key={note}>{note}</p>)}
          </div>
        </div>
      )}
    </>
  );
}
