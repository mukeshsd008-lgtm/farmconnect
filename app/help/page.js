"use client";

import { useState } from "react";
import { useFarm } from "../../components/FarmProvider";
import { PageHead } from "../../components/Shell";
import { when } from "../../lib/format";

const FAQS = [
  ["How do I list a crop?", "Sign in as a farmer, open My products, and publish quantity, price, district and a short grade note. A photo helps. Pause the listing when the lot is committed."],
  ["How does an order move?", "The buyer places it. The farmer accepts, and stock drops then. Packed, in transit and delivered are the farmer’s updates. The buyer can cancel only before acceptance."],
  ["Does payment leave my bank?", "No. Record demo UPI payment only writes a status on the order so both sides can see it. Nothing is debited."],
  ["Can a buyer message before ordering?", "Yes. Open the listing and choose Message. Agree the grade there, then place the order for the quantity you will take."],
  ["Who answers a transport request?", "The request is stored on your account and with operations. In this pilot the provider is reached on the phone number printed on the listing."],
  ["The agronomy advice feels cautious.", "It is meant to be. Spray and fertilizer doses change by crop stage and district advice. Take the symptom or the soil card to a local officer."],
];

export default function HelpPage() {
  const { data, act, pending } = useFarm();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <PageHead kicker="Support" title="Help" lede="Answers for the pilot, and a ticket if you are signed in." />
      {FAQS.map(([question, answer]) => (
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      ))}
      <section className="section split">
        <form className="panel" onSubmit={async (event) => {
          event.preventDefault();
          await act("ticket.create", { subject, message }, "Ticket sent");
          setSubject("");
          setMessage("");
        }}>
          <h2>Contact</h2>
          {!data.user && <p className="notice">Sign in before sending a ticket so operations can reply on the right account.</p>}
          <label className="field"><span>Subject</span><input value={subject} onChange={(event) => setSubject(event.target.value)} required /></label>
          <label className="field"><span>Message</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} required /></label>
          <button className="btn btn-primary" disabled={pending || !data.user} type="submit">Send ticket</button>
        </form>
        <div className="panel">
          <h2>Your tickets</h2>
          {data.tickets.length === 0 && <p className="muted">No tickets yet.</p>}
          {data.tickets.map((ticket) => (
            <article key={ticket.id} className="list-row">
              <span><b>{ticket.subject}</b><br /><span className="muted">{when(ticket.createdAt)}</span></span>
              <span className="badge">{ticket.status}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
