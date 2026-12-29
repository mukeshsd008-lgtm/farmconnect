"use client";

import { useState } from "react";
import { PageHead, Disclaimer } from "../../components/Shell";
import { useFarm } from "../../components/FarmProvider";
import { DISTRICTS } from "../../lib/catalog";
import { SEASONS, recommendCrops } from "../../lib/advisory";

export default function CropsPage() {
  const { data } = useFarm();
  const [form, setForm] = useState({ district: data.user?.district || "Thanjavur", water: "canal", season: SEASONS[0] });
  const [picks, setPicks] = useState(null);

  return (
    <>
      <PageHead kicker="Season plan" title="Crop recommendations" lede="A short list based on district pattern, water and the Tamil Nadu season you are actually in." />
      <Disclaimer />
      <form className="panel form-grid" onSubmit={(event) => { event.preventDefault(); setPicks(recommendCrops(form)); }}>
        <label className="field"><span>District</span><select value={form.district} onChange={(event) => setForm({ ...form, district: event.target.value })}>{DISTRICTS.map((district) => <option key={district}>{district}</option>)}</select></label>
        <label className="field"><span>Water</span>
          <select value={form.water} onChange={(event) => setForm({ ...form, water: event.target.value })}>
            <option value="canal">Canal, assured</option>
            <option value="well-assured">Well, assured</option>
            <option value="well-limited">Well, limited</option>
            <option value="rainfed">Rainfed</option>
          </select>
        </label>
        <label className="field span-2"><span>Season</span><select value={form.season} onChange={(event) => setForm({ ...form, season: event.target.value })}>{SEASONS.map((season) => <option key={season}>{season}</option>)}</select></label>
        <button className="btn btn-primary" type="submit">Recommend crops</button>
      </form>
      {picks && (
        <div className="card-grid" style={{ marginTop: 14 }}>
          {picks.map((pick) => (
            <article key={pick.crop} className="card">
              <span className="badge">{pick.fit}</span>
              <h3>{pick.crop}</h3>
              <p>{pick.why}</p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
