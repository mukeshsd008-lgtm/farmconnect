"use client";

import Link from "next/link";
import { useFarm } from "../../components/FarmProvider";
import { PageHead, Empty } from "../../components/Shell";
import { when } from "../../lib/format";

export default function NotificationsPage() {
  const { data, act } = useFarm();
  if (!data.user) return <Empty title="Notifications" body="Sign in to see orders, messages and service updates." href="/login" label="Sign in" />;

  return (
    <>
      <PageHead
        kicker="Inbox"
        title="Notifications"
        lede="Orders, messages, interests and support updates for this account."
        actions={<button className="btn btn-small" type="button" onClick={() => act("notification.readAll", {}, "All caught up")}>Mark all read</button>}
      />
      {data.notifications.length === 0 && <Empty title="You are caught up" body="New orders and messages will land here." />}
      <div className="list">
        {data.notifications.map((item) => (
          <Link key={item.id} href={item.href || "/notifications"} className="panel list-row" onClick={() => act("notification.read", { id: item.id })}>
            <span>
              {!item.read && <span className="badge">New</span>}
              <b>{item.title}</b>
              <br />
              <span className="muted">{item.body}</span>
            </span>
            <span className="muted">{when(item.createdAt)}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
