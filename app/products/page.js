"use client";

import { useState } from "react";
import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { DISTRICTS, UNITS } from "../../lib/catalog";
import { inr } from "../../lib/format";

const BLANK = { title: "", crop: "", variety: "", qty: "", unit: "kg", price: "", district: "Thanjavur", village: "", description: "", image: "" };

export default function ProductsPage() {
  const { data, act, pending, setToast } = useFarm();
  const [form, setForm] = useState(BLANK);
  const [open, setOpen] = useState(false);
  const user = data.user;

  if (!user || user.role !== "farmer") {
    return <Empty title="Farmer listings live here" body="Sign in with a farmer account to publish and manage stock." href="/login" label="Sign in" />;
  }

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 350000) {
      setToast("Use a photo under 350 KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("image", String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  async function submit(event) {
    event.preventDefault();
    await act("product.create", { ...form, price: Number(form.price), qty: Number(form.qty) }, "Listing published");
    setForm({ ...BLANK, district: user.district, village: user.village });
    setOpen(false);
  }

  const interests = data.interests.filter((item) => data.myProducts.some((product) => product.id === item.productId));

  return (
    <>
      <PageHead
        kicker="Stock"
        title="My products"
        lede="Publish a lot with a photo, a village and a price. Pause it when the stock is committed."
        actions={<button className="btn btn-primary" type="button" onClick={() => setOpen((value) => !value)}>{open ? "Close form" : "Add product"}</button>}
      />
      {open && (
        <form className="panel form-grid" onSubmit={submit}>
          <label className="field"><span>Title</span><input value={form.title} onChange={(event) => set("title", event.target.value)} required /></label>
          <label className="field"><span>Crop</span><input value={form.crop} onChange={(event) => set("crop", event.target.value)} required placeholder="Rice, banana, turmeric…" /></label>
          <label className="field"><span>Variety</span><input value={form.variety} onChange={(event) => set("variety", event.target.value)} /></label>
          <label className="field"><span>Quantity</span><input type="number" min="0.1" step="0.1" value={form.qty} onChange={(event) => set("qty", event.target.value)} required /></label>
          <label className="field"><span>Unit</span><select value={form.unit} onChange={(event) => set("unit", event.target.value)}>{UNITS.map((unit) => <option key={unit}>{unit}</option>)}</select></label>
          <label className="field"><span>Price per unit (INR)</span><input type="number" min="1" step="1" value={form.price} onChange={(event) => set("price", event.target.value)} required /></label>
          <label className="field"><span>District</span><select value={form.district} onChange={(event) => set("district", event.target.value)}>{DISTRICTS.map((district) => <option key={district}>{district}</option>)}</select></label>
          <label className="field"><span>Village</span><input value={form.village} onChange={(event) => set("village", event.target.value)} /></label>
          <label className="field span-2"><span>Description</span><textarea value={form.description} onChange={(event) => set("description", event.target.value)} /></label>
          <label className="field span-2"><span>Photo, optional, under 450 KB</span><input type="file" accept="image/*" onChange={onFile} /></label>
          {form.image && <img className="preview span-2" alt="Preview" src={form.image} />}
          <button className="btn btn-primary" disabled={pending} type="submit">Publish listing</button>
        </form>
      )}
      <div className="list" style={{ marginTop: 16 }}>
        {data.myProducts.length === 0 && <Empty title="No listings yet" body="Add the crop you can actually load this week." />}
        {data.myProducts.map((product) => (
          <article key={product.id} className="panel">
            <div className="list-row">
              <div>
                <span className={product.status === "active" ? "badge" : "badge muted"}>{product.status}</span>
                <h3>{product.title}</h3>
                <span className="muted">{product.village}, {product.district}</span>
              </div>
              <div>
                <b className="price">{inr(product.price)}</b>
                <div className="muted">/ {product.unit}</div>
              </div>
            </div>
            <div className="row">
              <label className="field"><span>Stock</span><input type="number" defaultValue={product.qty} key={`${product.id}-${product.qty}`} onBlur={(event) => act("product.update", { id: product.id, qty: Number(event.target.value) }, "Stock updated")} /></label>
              <label className="field"><span>Price</span><input type="number" defaultValue={product.price} key={`${product.id}-${product.price}`} onBlur={(event) => act("product.update", { id: product.id, price: Number(event.target.value) }, "Price updated")} /></label>
            </div>
            <div className="row">
              <button className="btn btn-small" type="button" onClick={() => act("product.update", { id: product.id, status: product.status === "active" ? "paused" : "active" }, "Listing updated")}>{product.status === "active" ? "Pause" : "Resume"}</button>
              <button className="btn btn-small btn-danger" type="button" onClick={() => act("product.delete", { id: product.id }, "Listing removed")}>Remove</button>
              <Link className="btn btn-small" href={`/marketplace/${product.id}`}>View</Link>
            </div>
            <div>
              {interests.filter((item) => item.productId === product.id).map((item) => (
                <div key={item.id} className="muted">{item.buyerName} is interested · <Link href={`/messages?to=${item.buyerId}&product=${product.id}`}>Message</Link></div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
