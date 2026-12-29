"use client";

import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { Empty } from "../../components/Shell";
import { inr, orderLabel } from "../../lib/format";

export default function FarmerDashboard() {
  const { data } = useFarm();
  const user = data.user;
  if (!user || user.role !== "farmer") {
    return <Empty title="This is the farmer desk" body="Sign in with a farmer account to manage stock, orders and services." href="/login" label="Sign in" />;
  }
  const sales = data.orders.filter((order) => order.sellerId === user.id && order.payment === "recorded").reduce((sum, order) => sum + order.total, 0);
  const openOrders = data.orders.filter((order) => order.sellerId === user.id && !["delivered", "rejected", "cancelled"].includes(order.status));
  const stock = data.myProducts.reduce((sum, product) => sum + Number(product.qty || 0), 0);

  return (
    <>
      <div className="kicker">Farmer desk</div>
      <h1>Good day, {user.name.split(" ")[0]}.</h1>
      <p className="lede">Navarai is the working season. Keep listed stock honest, answer buyers the same day, and move perishable lots before they sit.</p>
      <div className="stat-row">
        <div className="stat"><b>{data.myProducts.length}</b><span>Listings</span></div>
        <div className="stat"><b>{openOrders.length}</b><span>Open orders</span></div>
        <div className="stat"><b>{inr(sales)}</b><span>Recorded sales</span></div>
        <div className="stat"><b>{data.interests.length}</b><span>Buyer interests</span></div>
      </div>
      <div className="dash-grid" style={{ marginTop: 16 }}>
        <section className="panel">
          <div className="section-head"><h2>Orders</h2><Link href="/orders">Track</Link></div>
          {openOrders.length === 0 && <p className="muted">Nothing waiting. A new listing with a clear grade gets the next enquiry.</p>}
          {data.orders.filter((order) => order.sellerId === user.id).slice(0, 4).map((order) => (
            <div className="list-row" key={order.id}>
              <span>{order.title}<br /><span className="muted">{order.buyerName}</span></span>
              <span><b>{orderLabel(order.status)}</b><br />{inr(order.total)}</span>
            </div>
          ))}
        </section>
        <section className="panel">
          <h2>Nearby services</h2>
          <div className="list">
            <Link href="/transport">Find a truck out of {user.district}</Link>
            <Link href="/storage">Hold stock in a cold room</Link>
            <Link href="/equipment">Hire a machine</Link>
            <Link href="/labour">Book a crew</Link>
            <Link href="/insights">Read mandi prices</Link>
            <Link href="/assistant">Ask the assistant</Link>
          </div>
          <p className="muted">Listed quantity across crops: {stock}</p>
        </section>
      </div>
      <section className="panel" style={{ marginTop: 16 }}>
        <div className="section-head"><h2>Your lots</h2><Link className="btn btn-primary btn-small" href="/products">Manage products</Link></div>
        <div className="card-grid">
          {data.myProducts.slice(0, 3).map((product) => (
            <Link key={product.id} href={`/marketplace/${product.id}`} className="card">
              <span className="badge">{product.status}</span>
              <h3>{product.title}</h3>
              <div className="price">{inr(product.price)} <span className="muted">/ {product.unit}</span></div>
              <span className="muted">{product.qty} {product.unit} left</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
