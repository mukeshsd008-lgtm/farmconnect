"use client";

import { useFarm } from "../../components/FarmProvider";
import { Empty, PageHead } from "../../components/Shell";
import { inr, orderLabel, when } from "../../lib/format";

export default function AdminPage() {
  const { data, act, pending } = useFarm();
  const user = data.user;
  if (!user || user.role !== "admin") {
    return <Empty title="Operations desk" body="Sign in with the operations account to review people, listings and tickets." href="/login" label="Sign in" />;
  }
  const openTickets = data.tickets.filter((ticket) => ticket.status === "open").length;

  return (
    <>
      <PageHead kicker="Operations" title="Pilot desk" lede="Watch accounts, remove a listing that should not be public, and close support tickets." />
      <div className="stat-row">
        <div className="stat"><b>{data.stats.farmers}</b><span>Farmers</span></div>
        <div className="stat"><b>{data.stats.buyers}</b><span>Buyers</span></div>
        <div className="stat"><b>{data.stats.listings}</b><span>Active listings</span></div>
        <div className="stat"><b>{openTickets}</b><span>Open tickets</span></div>
      </div>
      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Accounts</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Role</th><th>District</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {data.users.map((account) => (
                <tr key={account.id}>
                  <td>{account.name}<br /><span className="muted">{account.email}</span></td>
                  <td>{account.role}</td>
                  <td>{account.district}</td>
                  <td>{account.status}</td>
                  <td>{account.id !== user.id && (
                    <button className="btn btn-small" disabled={pending} type="button" onClick={() => act("admin.userStatus", { userId: account.id, status: account.status === "active" ? "suspended" : "active" }, "Account updated")}>
                      {account.status === "active" ? "Suspend" : "Restore"}
                    </button>
                  )}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Orders</h2>
        {data.orders.map((order) => (
          <div className="list-row" key={order.id}>
            <span>{order.title}<br /><span className="muted">{order.buyerName} → {order.sellerName}</span></span>
            <span>{orderLabel(order.status)} · {inr(order.total)}</span>
          </div>
        ))}
      </section>
      <div className="split" style={{ marginTop: 16 }}>
        <section className="panel">
          <h2>Tickets</h2>
          {data.tickets.map((ticket) => (
            <article key={ticket.id} className="list-row">
              <span><b>{ticket.subject}</b><br />{ticket.message}<br /><span className="muted">{ticket.requesterName} · {when(ticket.createdAt)}</span></span>
              {ticket.status === "open" && <button className="btn btn-small" type="button" onClick={() => act("ticket.close", { id: ticket.id }, "Ticket closed")}>Close</button>}
            </article>
          ))}
        </section>
        <section className="panel">
          <h2>Service requests</h2>
          {data.requests.map((request) => (
            <article key={request.id} className="list-row">
              <span><b>{request.serviceName}</b><br /><span className="muted">{request.requesterName} · {request.date}</span></span>
              <span className="badge">{request.status}</span>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
