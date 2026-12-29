"use client";

import Link from "next/link";
import { PageHead } from "../../components/Shell";

export default function AboutPage() {
  return (
    <>
      <PageHead kicker="About" title="A shorter path from field to buyer." lede="Farm Connect 2.0 is a Tamil Nadu pilot for farmers who want a buyer, a truck, a cold room or a crew without handing the crop through a chain of middlemen." />
      <div className="card-grid">
        <article className="card"><h3>Direct lots</h3><p>A listing carries quantity, grade, village and the farmer’s price. The buyer messages that farmer.</p></article>
        <article className="card"><h3>Less waste</h3><p>Cold rooms, ripening rooms and same-week transport sit next to the listing so a soft market day is not the only exit.</p></article>
        <article className="card"><h3>Services in the open</h3><p>Equipment and labour show a rate before anyone makes a call. The request is recorded on the account.</p></article>
      </div>
      <section className="section split">
        <div>
          <h2>Why Tamil Nadu first</h2>
          <p>The delta, the Kongu turmeric belt, the Theni banana valley and the Koyambedu demand centre are different trades. A national form with one price box ignores that. Districts, seasons and market names are part of the product. The same order model can open in another state later.</p>
          <p>Navarai, Samba and Kuruvai are the calendar the crop pages use. Mandi notes name uzhavar sandhais instead of a generic “market”.</p>
        </div>
        <div className="panel">
          <h3>What this pilot does not do</h3>
          <p>It does not move money. A recorded UPI mark is a status between buyer and farmer.</p>
          <p>It does not diagnose a leaf from a photograph or prescribe a spray dose. The agronomy tools point to a soil health card and a Krishi Vigyan Kendra.</p>
          <Link className="btn btn-primary" href="/register">Join the pilot</Link>
        </div>
      </section>
    </>
  );
}
