"use client";

import { useState } from "react";
import { useFarm } from "../../components/FarmProvider";
import { PageHead } from "../../components/Shell";
import { inr } from "../../lib/format";

export default function InsightsPage() {
  const { data } = useFarm();
  const [demand, setDemand] = useState("All");
  const rows = data.market.filter((item) => demand === "All" || item.demand === demand);

  return (
    <>
      <PageHead kicker="Mandi board" title="Demand and prices" lede="A reference board for listing prices in this pilot. It is not a live exchange feed. Use it to sit near the market, then confirm with the buyer." />
      <div className="chips" style={{ marginBottom: 16 }}>
        {["All", "High", "Steady", "Soft"].map((item) => (
          <button type="button" key={item} className={demand === item ? "chip on" : "chip"} onClick={() => setDemand(item)}>{item}</button>
        ))}
      </div>
      <div className="card-grid">
        {rows.map((item) => {
          const max = Math.max(...item.series);
          return (
            <article key={item.id} className="card">
              <div className="list-row">
                <h3>{item.crop}</h3>
                <span className={item.demand === "Soft" ? "badge clay" : item.demand === "High" ? "badge" : "badge gold"}>{item.demand}</span>
              </div>
              <div className="price">{inr(item.price)} <span className="muted">/ {item.unit}</span></div>
              <p className="muted">{item.change > 0 ? "+" : ""}{item.change}% over the week · {item.market}</p>
              <div className="bars" aria-hidden="true">
                {item.series.map((value, index) => <i key={index} style={{ height: `${(value / max) * 100}%` }} />)}
              </div>
              <p>{item.note}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
