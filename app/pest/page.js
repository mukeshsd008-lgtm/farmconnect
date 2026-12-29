"use client";

import { useMemo, useState } from "react";
import { PageHead, Disclaimer } from "../../components/Shell";
import { PESTS, identifyPest } from "../../lib/advisory";

export default function PestPage() {
  const crops = [...new Set(PESTS.map((item) => item.crop))];
  const [crop, setCrop] = useState(crops[0]);
  const [selected, setSelected] = useState([]);
  const [ranked, setRanked] = useState(null);
  const symptoms = useMemo(() => [...new Set(PESTS.filter((item) => item.crop === crop).flatMap((item) => item.symptoms))], [crop]);

  function toggle(symptom) {
    setSelected((current) => current.includes(symptom) ? current.filter((item) => item !== symptom) : [...current, symptom]);
  }

  return (
    <>
      <PageHead kicker="Field check" title="Pest and disease library" lede="Tick the symptoms you can see. The match is a reading of this library, not a lab result and not a spray instruction." />
      <Disclaimer />
      <div className="panel">
        <label className="field"><span>Crop</span>
          <select value={crop} onChange={(event) => { setCrop(event.target.value); setSelected([]); setRanked(null); }}>
            {crops.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <div className="chips" style={{ marginTop: 12 }}>
          {symptoms.map((symptom) => (
            <button type="button" key={symptom} className={selected.includes(symptom) ? "chip on" : "chip"} onClick={() => toggle(symptom)}>{symptom}</button>
          ))}
        </div>
        <button className="btn btn-primary" type="button" style={{ marginTop: 12 }} onClick={() => setRanked(identifyPest({ crop, symptoms: selected }))}>Match symptoms</button>
      </div>
      {ranked && (
        <div className="list" style={{ marginTop: 14 }}>
          {selected.length === 0 && <p className="notice">Select at least one symptom.</p>}
          {ranked.map((item) => (
            <article key={item.name} className="panel">
              <div className="list-row">
                <h3>{item.name}</h3>
                <b>{Math.round(item.score * 100)}% overlap</b>
              </div>
              <p className="muted">{item.scientific}</p>
              <p>{item.about}</p>
              <p>{item.action}</p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
