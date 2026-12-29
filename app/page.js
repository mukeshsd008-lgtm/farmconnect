"use client";

import Link from "next/link";
import { useFarm } from "../components/FarmProvider";
import { inr } from "../lib/format";

const ROLES = [
  ["Farmers", "List a grade, a village and a price. Talk to the buyer who will actually take the load.", "/register"],
  ["Buyers", "Search produce across Tamil Nadu and place an order without a chain of commission agents.", "/marketplace"],
  ["Transport", "Trucks and reefers that already run delta, Kongu and southern lanes.", "/transport"],
  ["Cold storage", "Hold vegetables, spices or banana instead of selling into a soft day.", "/storage"],
  ["Equipment", "Hire a transplanter, rotavator or boiler for the days you need it.", "/equipment"],
  ["Labour", "Book a harvest or weeding crew with the rate shown per person.", "/labour"],
];

export default function HomePage() {
  const { data } = useFarm();
  const featured = (data?.products || []).slice(0, 3);
  const ticker = [...(data?.market || []), ...(data?.market || [])];

  return (
    <>
      <section className="hero">
        <div>
          <div className="kicker">Tamil Nadu pilot · Navarai season</div>
          <h1>Sell the harvest. Skip the extra hands.</h1>
          <p className="lede">Farm Connect 2.0 links farmers and buyers, then puts transport, cold rooms, machines and labour on the same desk. Prices stay visible. The crop moves with fewer people taking a cut.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/register">Start as a farmer</Link>
            <Link className="btn" href="/marketplace">Browse produce</Link>
          </div>
          <div className="stat-row">
            <div className="stat"><b>{data.stats.listings}</b><span>Live listings</span></div>
            <div className="stat"><b>{data.stats.farmers}</b><span>Farmer profiles</span></div>
            <div className="stat"><b>38</b><span>Districts covered</span></div>
            <div className="stat"><b>{data.stats.orders}</b><span>Orders on record</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80" alt="Green crop fields at sunrise" />
          <div className="float-card">
            <span className="muted">Samba rice · Thanjavur</span>
            <strong>₹38/kg</strong>
            <em className="muted">Listed by a delta farmer, not a mandi stall.</em>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {ticker.map((item, index) => (
            <span key={`${item.id}-${index}`}><b>{item.crop}</b> {inr(item.price)}/{item.unit} · {item.market}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <div className="kicker">Who it is for</div>
            <h2>One desk for the people who move food.</h2>
          </div>
        </div>
        <div className="card-grid">
          {ROLES.map(([title, copy, href]) => (
            <Link key={title} href={href} className="card">
              <h3>{title}</h3>
              <p className="muted">{copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <div className="kicker">On the market</div>
            <h2>Produce you can enquire about today.</h2>
          </div>
          <Link href="/marketplace">View all</Link>
        </div>
        <div className="card-grid">
          {featured.map((product) => (
            <Link key={product.id} href={`/marketplace/${product.id}`} className="product-card">
              <div className="photo"><img src={product.image} alt="" /></div>
              <div className="body">
                <span className="badge">{product.district}</span>
                <h3>{product.title}</h3>
                <div className="price">{inr(product.price)}<span className="muted"> / {product.unit}</span></div>
                <span className="muted">{product.qty} {product.unit} · {product.sellerName}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <div className="kicker">How a sale runs</div>
          <h2>From village listing to a recorded handover.</h2>
          <div className="list">
            {["The farmer publishes quantity, price, photo and village.", "A buyer messages, then places an order for part of the stock.", "The farmer accepts, and the available quantity drops.", "Transport or storage can be requested against the same crop.", "Payment status is recorded in the order. In this pilot, no money moves."].map((step, index) => (
              <div className="list-row" key={step}><b>0{index + 1}</b><span>{step}</span></div>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="kicker">Agronomy, kept honest</div>
          <h3>An assistant that reads the season, not a spray bottle.</h3>
          <p className="muted">Soil numbers, crop choice, fertilizer splits and a pest library for Tamil Nadu crops. It will tell you when to call a KVK. It will not invent a dose.</p>
          <div className="row">
            <Link className="btn btn-primary" href="/assistant">Ask the assistant</Link>
            <Link className="btn" href="/pest">Pest library</Link>
          </div>
        </div>
      </section>

      <section className="section panel">
        <div className="kicker">Built for a state, ready for a country</div>
        <h2>Tamil Nadu first.</h2>
        <p className="muted">Districts, uzhavar sandhai names, delta and Kongu crops, and Navarai timing are in the product. The same listing, order and service model extends district by district when the pilot grows.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/register">Create an account</Link>
          <Link className="btn" href="/about">Read the approach</Link>
        </div>
      </section>
    </>
  );
}
