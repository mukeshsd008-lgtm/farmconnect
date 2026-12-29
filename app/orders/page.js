"use client";

import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { ORDER_FLOW, inr, orderLabel, when } from "../../lib/format";

export default function OrdersPage() {
  const { data, act, pending } = useFarm();
  const user = data.user;
  if (!user) return <Empty title="Orders stay with your account" body="Sign in to place, accept and track a load." href="/login" label="Sign in" />;

  return (
    <>
      <PageHead kicker="Tracking" title="Orders" lede="A placed order waits for the farmer. Stock drops only when it is accepted. Payment recorded here is a demo mark, not a bank transfer." />
      {data.orders.length === 0 && <Empty title="No orders yet" body="Browse the marketplace and request a quantity you can actually take." href="/marketplace" label="Find produce" />}
      <div className="list">
        {data.orders.map((order) => {
          const seller = user.id === order.sellerId;
          const closed = ["rejected", "cancelled"].includes(order.status);
          return (
            <article key={order.id} className="panel">
              <div className="list-row">
                <div>
                  <h3>{order.title}</h3>
                  <span className="muted">{seller ? order.buyerName : order.sellerName} · {when(order.updatedAt)}</span>
                </div>
                <div>
                  <b>{inr(order.total)}</b>
                  <div className="muted">{order.qty} {order.unit} @ {inr(order.unitPrice)}</div>
                </div>
              </div>
              <div className="timeline">
                {closed ? <span className="step bad">{orderLabel(order.status)}</span> : ORDER_FLOW.map((step) => (
                  <span key={step} className={ORDER_FLOW.indexOf(step) <= ORDER_FLOW.indexOf(order.status) ? "step on" : "step"}>{orderLabel(step)}</span>
                ))}
                <span className={order.payment === "recorded" ? "badge" : "badge muted"}>{order.payment === "recorded" ? "Payment recorded" : "Payment open"}</span>
              </div>
              {order.note && <p className="muted">{order.note}</p>}
              {(seller ? order.buyerPhone : order.sellerPhone) && <p>Phone {seller ? order.buyerPhone : order.sellerPhone}</p>}
              <div className="row">
                {seller && order.status === "placed" && (
                  <>
                    <button className="btn btn-primary btn-small" disabled={pending} type="button" onClick={() => act("order.status", { id: order.id, status: "accepted" }, "Order accepted")}>Accept</button>
                    <button className="btn btn-small btn-danger" disabled={pending} type="button" onClick={() => act("order.status", { id: order.id, status: "rejected" }, "Order declined")}>Decline</button>
                  </>
                )}
                {seller && order.status === "accepted" && <button className="btn btn-small" type="button" onClick={() => act("order.status", { id: order.id, status: "packed" }, "Marked packed")}>Mark packed</button>}
                {seller && order.status === "packed" && <button className="btn btn-small" type="button" onClick={() => act("order.status", { id: order.id, status: "shipped" }, "Marked in transit")}>Mark in transit</button>}
                {seller && order.status === "shipped" && <button className="btn btn-small" type="button" onClick={() => act("order.status", { id: order.id, status: "delivered" }, "Marked delivered")}>Mark delivered</button>}
                {!seller && order.status === "placed" && <button className="btn btn-small btn-danger" type="button" onClick={() => act("order.status", { id: order.id, status: "cancelled" }, "Order cancelled")}>Cancel</button>}
                {!seller && !["placed", "rejected", "cancelled"].includes(order.status) && order.payment !== "recorded" && (
                  <button className="btn btn-clay btn-small" type="button" onClick={() => act("order.pay", { id: order.id }, "Payment recorded")}>Record demo UPI payment</button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
