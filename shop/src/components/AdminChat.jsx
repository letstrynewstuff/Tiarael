

import { useEffect, useRef, useState } from "react";
import { useAdminChats, refreshAdminChats } from "../data/chatStore.js";
import {
  getChatRequest,
  replyChatRequest,
  readChatRequest,
} from "../api/adminApi.js";
import { errorMessage } from "../api/axios.js";
import BrandLoader from "./BrandLoader.jsx";

const time = (iso) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function AdminChat() {
  const { chats, loaded, error: listError } = useAdminChats();
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);

  const active = chats.find((c) => c.id === activeId) ?? null;

  // Load the open conversation and keep it fresh.
  useEffect(() => {
    setMessages([]);
    setError("");
    if (!activeId) return;
    let stop = false;

    const tick = async () => {
      try {
        const { data } = await getChatRequest(activeId);
        if (stop) return;
        setMessages((prev) =>
          prev.length === data.messages.length &&
          prev.at(-1)?.id === data.messages.at(-1)?.id
            ? prev
            : data.messages,
        );
      } catch {
        /* try again on the next tick */
      }
    };

    tick();
    const t = setInterval(() => {
      if (!document.hidden) tick();
    }, 4000);
    return () => {
      stop = true;
      clearInterval(t);
    };
  }, [activeId]);

  // Opening a chat (or a new message arriving in it) marks it read.
  const lastId = messages.at(-1)?.id;
  useEffect(() => {
    if (!activeId || !lastId) return;
    readChatRequest(activeId)
      .then(refreshAdminChats)
      .catch(() => {});
  }, [activeId, lastId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [activeId, messages.length]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || !active || sending) return;
    setSending(true);
    setError("");
    try {
      const { data } = await replyChatRequest(active.id, body);
      setMessages((m) =>
        m.some((x) => x.id === data.message.id) ? m : [...m, data.message],
      );
      setText("");
      refreshAdminChats();
    } catch (err) {
      setError(errorMessage(err));
    }
    setSending(false);
  };

  return (
    <div className={`ad-card ch${active ? " is-thread" : ""}`}>
      <aside className="ch__list" aria-label="Conversations">
        <h2 className="ad-h">Chats</h2>
        {!loaded && <BrandLoader layout="block" size="sm" />}

        {listError && <p className="ad-msg is-error">{listError}</p>}
        {loaded && chats.length === 0 && (
          <p className="ad-muted">No conversations yet.</p>
        )}

        {chats.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`ch__item${c.id === activeId ? " is-active" : ""}`}
            onClick={() => setActiveId(c.id)}
          >
            <span className="ch__avatar" aria-hidden="true">
              {c.name?.charAt(0)?.toUpperCase() ?? "?"}
            </span>
            <span className="ch__meta">
              <strong>{c.name}</strong>
              <span className="ch__preview">
                {c.last?.from === "admin" ? "You: " : ""}
                {c.last?.text ?? "No messages yet"}
              </span>
            </span>
            {c.unread > 0 && <span className="ad__badge">{c.unread}</span>}
          </button>
        ))}
      </aside>

      <section className="ch__thread" aria-label="Conversation">
        {active ? (
          <>
            <header className="ch__head">
              <button
                type="button"
                className="ch__back"
                onClick={() => setActiveId(null)}
                aria-label="Back to chats"
              >
                ←
              </button>
              <div>
                <strong>{active.name}</strong>
                {active.email && <div className="ad-muted">{active.email}</div>}
              </div>
            </header>

            <div className="ch__msgs">
              {messages.map((m) => (
                <div key={m.id} className={`ch__msg ch__msg--${m.from}`}>
                  <p>{m.text}</p>
                  <time dateTime={m.at}>{time(m.at)}</time>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <form className="ch__form" onSubmit={send}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a reply…"
                aria-label="Reply"
                maxLength={1000}
              />
              <button
                type="submit"
                className="ad-btn"
                disabled={!text.trim() || sending}
              >
                Send
              </button>
            </form>
            {error && (
              <p className="ad-msg is-error" style={{ padding: "0 16px 12px" }}>
                {error}
              </p>
            )}
          </>
        ) : (
          <p className="ch__empty">Select a conversation to read and reply.</p>
        )}
      </section>
    </div>
  );
}