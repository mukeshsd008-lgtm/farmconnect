"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useFarm } from "../../../components/FarmProvider";
import { Empty } from "../../../components/Shell";
import { inr } from "../../../lib/format";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data, act, pending } = useFarm();
  const product = data.products.find((item) => item.id === id) || data.myProducts.find((item) => item.id === id);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const user = data.user;
  const interested = data.interests.some((item) => item.productId === id && item.buyerId === user?.id);

  if (!product || product.status === "removed") {
    return <Empty title="This listing is not available" body="It may have been paused or removed." href="/marketplace" label="Back to the market" />;
  }

  async function order(event) {
    event.preventDefault();
    if (!user) return router.push("/login");
    await act("order.create", { productId: product.id, qty: Number(qty), note }, "Order placed");
    router.push("/orders");
  }

  async function interest() {
    if (!user) return router.push("/login");
    await act("interest.add", { productId: product.id }, "Interest sent to the farmer");
  }

  return (
    <div className="split">
      <div className="panel">
        <img className="preview" style={{ height: 320 }} src={product.image} alt={product.title} />
        <div className="kicker">{product.crop}{product.variety ? ` · ${product.variety}` : ""}</div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <div className="list-row"><span>Available</span><b>{product.qty} {product.unit}</b></div>
        <div className="list-row"><span>Village</span><b>{product.village}, {product.district}</b></div>
        <div className="list-row"><span>Farmer</span><b>{product.sellerName}</b></div>
        {product.status === "paused" && <p className="notice">This listing is paused. Buyers cannot order it.</p>}
      </div>
      <form className="panel" onSubmit={order}>
        <div className="price">{inr(product.price)} <span className="muted">/ {product.unit}</span></div>
        <p className="muted">Asking price from the farmer. Bargaining happens in messages before you order.</p>
        <label className="field"><span>Quantity ({product.unit})</span><input type="number" min="1" max={product.qty} step="0.1" value={qty} onChange={(event) => setQty(event.target.value)} /></label>
        <label className="field"><span>Note to the farmer</span><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Bag size, delivery market, moisture…" /></label>
        <div className="price">{inr(Number(qty) * product.price)}</div>
        <button className="btn btn-primary btn-block" disabled={pending || product.status !== "active" || product.qty <= 0} type="submit">
          {user?.role === "buyer" ? "Place order" : "Sign in as a buyer to order"}
        </button>
        <button className="btn btn-block" type="button" disabled={pending || interested} onClick={interest}>{interested ? "Interest recorded" : "Register interest"}</button>
        <Link className="btn btn-block" href={user ? `/messages?to=${product.sellerId}&product=${product.id}` : "/login"}>Message {product.sellerName.split(" ")[0]}</Link>
      </form>
    </div>
  );
}
