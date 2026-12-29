"use client";

import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { Empty } from "../../components/Shell";
import { inr, orderLabel } from "../../lib/format";

export default function BuyerDashboard() {
  const { data } = useFarm();
  const user = data.user;
  if (!user || user.role !== "buyer") {
    return <Empty title="This is the buyer desk" body="Sign in with a buyer account to follow orders and messages." href="/login" label="Sign in" />;
  }
  const mine = data.orders.filter((order) => order.buyerId === user.id);
  const spend = mine.filter((order) => order.payment === "recorded").reduce((sum, order) => sum + order.total, 0);

  return (
    <>
      <div className="kicker">Buyer desk</div>
      <h1>{user.name.split(" ")[0]}, the market is open.</h1>
      <p className="lede">Search farm-gate lots, message before you commit, and track the load from acceptance to delivery.</p>
      <div className="stat-row">
        <div className="stat"><b>{data.products.length}</b><span>Listings you can buy</span></div>
        <div className="stat"><b>{mine.length}</b><span>Your orders</span></div>
        <div className="stat"><b>{inr(spend)}</b><span>Recorded payments</span></div>
        <div className="stat"><b>{data.interests.length}</b><span>Interests sent</span></div>
      </div>
      <div className="dash-grid" style={{ marginTop: 16 }}>
        <section className="panel">
          <div className="section-head"><h2>Recent orders</h2><Link href="/orders">All orders</Link></div>
          {mine.length === 0 && <p className="muted">No orders yet. Start with a crop you already know how to move.</p>}
          {mine.slice(0, 5).map((order) => (
            <div className="list-row" key={order.id}>
              <span>{order.title}<br /><span className="muted">{order.sellerName}</span></span>
              <span><b>{orderLabel(order.status)}</b><br />{inr(order.total)}</span>
            </div>
          ))}
        </section>
        <section className="panel">
          <h2>Move the lot</h2>
          <div className="list">
            <Link href="/marketplace">Browse produce</Link>
            <Link href="/messages">Open messages</Link>
            <Link href="/transport">Arrange transport</Link>
            <Link href="/storage">Find a cold room</Link>
            <Link href="/insights">Check mandi prices</Link>
          </div>
        </section>
      </div>
      <section className="section">
        <h2>Fresh listings</h2>
        <div className="card-grid">
          {data.products.slice(0, 3).map((product) => (
            <Link key={product.id} href={`/marketplace/${product.id}`} className="product-card">
              <div className="photo"><img src={product.image} alt="" /></div>
              <div className="body">
                <h3>{product.title}</h3>
                <div className="price">{inr(product.price)} <span className="muted">/ {product.unit}</span></div>
                <span className="muted">{product.district}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
