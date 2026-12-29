"use client";

import { useState } from "react";
import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Disclaimer } from "../../components/Shell";
import { assist } from "../../lib/advisory";

const PROMPTS = [
  "What price should I ask for turmeric?",
  "What can I sow in Thanjavur this season?",
  "My paddy has diamond-shaped spots",
  "Where can I store banana?",
  "How do I list a crop?",
];

export default function AssistantPage() {
  const { data } = useFarm();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", ...assist("hello", { products: data.products, district: data.user?.district || "Thanjavur" }) },
  ]);

  function ask(text) {
    const clean = text.trim();
    if (!clean) return;
    const reply = assist(clean, { products: data.products, district: data.user?.district || "Thanjavur" });
    setMessages((current) => [...current, { role: "user", text: clean }, { role: "assistant", ...reply }]);
    setQuestion("");
  }

  return (
    <>
      <PageHead kicker="Farm assistant" title="Ask about the season" lede="Prices, crop choice, storage and where to take a sick plant. Doses stay with your local officer." />
      <Disclaimer />
      <div className="chips" style={{ margin: "14px 0" }}>
        {PROMPTS.map((prompt) => <button type="button" key={prompt} className="chip" onClick={() => ask(prompt)}>{prompt}</button>)}
      </div>
      <div className="panel">
        <div className="thread">
          {messages.map((message, index) => (
            <div key={index} className={message.role === "user" ? "msg mine" : "msg"}>
              {message.text && <p>{message.text}</p>}
              {message.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {message.actions && (
                <div className="row">
                  {message.actions.map((action) => <Link key={action.href} href={action.href}>{action.label}</Link>)}
                </div>
              )}
            </div>
          ))}
        </div>
        <form className="row" style={{ marginTop: 12 }} onSubmit={(event) => { event.preventDefault(); ask(question); }}>
          <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about a crop, a price or a symptom" aria-label="Question" />
          <button className="btn btn-primary" type="submit">Ask</button>
        </form>
      </div>
    </>
  );
}
