"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { DISTRICTS } from "../../lib/catalog";
import { inr } from "../../lib/format";

export default function MarketplacePage() {
  const { data } = useFarm();
  const [query, setQuery] = useState("");
  const [crop, setCrop] = useState("All");
  const [district, setDistrict] = useState("All");
  const [sort, setSort] = useState("newest");
  const crops = ["All", ...new Set(data.products.map((item) => item.crop))];

  const products = useMemo(() => {
    const text = query.toLowerCase();
    const list = data.products.filter((item) => {
      const haystack = `${item.title} ${item.crop} ${item.variety} ${item.sellerName} ${item.village}`.toLowerCase();
      if (text && !haystack.includes(text)) return false;
      if (crop !== "All" && item.crop !== crop) return false;
      if (district !== "All" && item.district !== district) return false;
      return true;
    });
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "qty") list.sort((a, b) => b.qty - a.qty);
    return list;
  }, [data.products, query, crop, district, sort]);

  return (
    <>
      <PageHead kicker="Marketplace" title="Produce from the farm gate" lede="Search by crop, district or farmer. Every price is the farmer’s asking price." />
      <div className="filters">
        <input placeholder="Search rice, turmeric, Theni, a farmer name…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search listings" />
        <select value={crop} onChange={(event) => setCrop(event.target.value)} aria-label="Crop">{crops.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={district} onChange={(event) => setDistrict(event.target.value)} aria-label="District">
          <option>All</option>
          {DISTRICTS.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort">
          <option value="newest">Newest</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="qty">Quantity</option>
        </select>
      </div>
      {products.length === 0 ? (
        <Empty title="No listings match" body="Clear a filter or ask a farmer you know to publish a lot." href="/register" label="Join as a farmer" />
      ) : (
        <div className="card-grid">
          {products.map((product) => (
            <Link key={product.id} href={`/marketplace/${product.id}`} className="product-card">
              <div className="photo"><img src={product.image} alt="" /></div>
              <div className="body">
                <span className="badge">{product.crop}</span>
                <h3>{product.title}</h3>
                <div className="price">{inr(product.price)} <span className="muted">/ {product.unit}</span></div>
                <span className="muted">{product.qty} {product.unit} available</span>
                <span>{product.sellerName} · {product.village}, {product.district}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
