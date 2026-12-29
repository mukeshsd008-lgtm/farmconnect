"use client";

import { useEffect, useMemo, useState } from "react";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { when } from "../../lib/format";

export default function MessagesPage() {
  const { data, act, pending } = useFarm();
  const user = data.user;
  const [active, setActive] = useState("");
  const [text, setText] = useState("");
  const [draft, setDraft] = useState(null);

  const threads = useMemo(() => {
    const map = new Map();
    data.messages.forEach((message) => {
      const current = map.get(message.threadKey) || {
        key: message.threadKey,
        messages: [],
        title: message.productTitle || "Direct message",
        productId: message.productId,
      };
      current.messages.push(message);
      current.otherId = message.fromId === user?.id ? message.toId : message.fromId;
      current.otherName = message.fromId === user?.id ? message.toName : message.fromName;
      map.set(message.threadKey, current);
    });
    return [...map.values()];
  }, [data.messages, user]);

  useEffect(() => {
    if (!user) return;
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (!to) return;
    const product = params.get("product") || "";
    const key = `${[user.id, to].sort().join(":")}:${product}`;
    const person = data.directory.find((item) => item.id === to);
    const title = [...data.products, ...data.myProducts].find((item) => item.id === product)?.title || "Direct message";
    setDraft({ key, otherId: to, otherName: person?.name || "Member", productId: product, title, messages: [] });
    setActive(key);
  }, [user, data.directory, data.products, data.myProducts]);

  if (!user) return <Empty title="Messages need an account" body="Sign in to talk with a farmer or a buyer." href="/login" label="Sign in" />;

  const list = draft && !threads.some((thread) => thread.key === draft.key) ? [draft, ...threads] : threads;
  const selected = list.find((thread) => thread.key === active) || list[0];

  async function send(event) {
    event.preventDefault();
    if (!selected || !text.trim()) return;
    await act("message.send", { toId: selected.otherId, productId: selected.productId, text }, "Message sent");
    setText("");
  }

  return (
    <>
      <PageHead kicker="Conversation" title="Messages" lede="Talk about grade, moisture and loading before an order is placed." />
      {list.length === 0 ? (
        <Empty title="No conversations yet" body="Open a listing and message the farmer." href="/marketplace" label="Browse produce" />
      ) : (
        <div className="split">
          <div className="panel list">
            {list.map((thread) => (
              <button type="button" key={thread.key} className="list-row" onClick={() => setActive(thread.key)}>
                <span><b>{thread.otherName}</b><br /><span className="muted">{thread.title}</span></span>
              </button>
            ))}
          </div>
          {selected && (
            <div className="panel">
              <h3>{selected.otherName}</h3>
              <p className="muted">{selected.title}</p>
              <div className="thread">
                {selected.messages.length === 0 && <p className="muted">Start the conversation. The other person gets a notification.</p>}
                {selected.messages.map((message) => (
                  <div key={message.id} className={message.fromId === user.id ? "msg mine" : "msg"}>
                    <div>{message.text}</div>
                    <small className="muted">{when(message.createdAt)}</small>
                  </div>
                ))}
              </div>
              <form onSubmit={send} className="row" style={{ marginTop: 12 }}>
                <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a message" aria-label="Message" />
                <button className="btn btn-primary" disabled={pending} type="submit">Send</button>
              </form>
            </div>
          )}
        </div>
      )}
    </>
  );
}
