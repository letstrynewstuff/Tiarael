import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "../data/authStore.js";
import {
  getMyChatRequest,
  sendChatRequest,
  getChatToken,
  saveChatToken,
} from "../api/chatApi.js";
import { errorMessage } from "../api/axios.js";

const SEEN_KEY = "tiarael.chat.seen";
const readSeen = () => {
  try {
    return localStorage.getItem(SEEN_KEY) || "";
  } catch {
    return "";
  }
};
const writeSeen = (v) => {
  try {
    localStorage.setItem(SEEN_KEY, v);
  } catch {
    /* ignore */
  }
};
const clock = (iso) =>
  new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

const css = `
.sc__fab{position:fixed;right:16px;bottom:16px;z-index:90;width:58px;height:58px;border:0;border-radius:50%;
  background:var(--ink);color:#fff;display:grid;place-items:center;cursor:pointer;
  box-shadow:0 6px 20px rgba(0,0,0,.25);transition:transform .2s}
.sc__fab:hover{transform:scale(1.06)}
.sc__dot{position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;
  background:#e53935;border:2px solid #fff}
.sc__panel{position:fixed;z-index:95;right:0;bottom:0;left:0;height:min(85svh,600px);display:flex;flex-direction:column;
  background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -4px 30px rgba(0,0,0,.25);overflow:hidden}
.sc__head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;
  background:var(--ink);color:#fff}
.sc__head strong{display:block;font-size:17px}
.sc__head span{font-size:13px;opacity:.75}
.sc__x{border:0;background:none;color:#fff;font-size:28px;line-height:1;cursor:pointer;padding:0 4px}
.sc__msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#faf7f4}
.sc__msg{max-width:82%;padding:10px 14px;border-radius:16px;background:#fff;border:1px solid #ece5df;align-self:flex-start}
.sc__msg p{margin:0 0 4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere;white-space:pre-wrap}
.sc__msg time{font-size:12px;color:#8a837d}
.sc__msg--user{align-self:flex-end;background:var(--ink);border-color:var(--ink);color:#fff}
.sc__msg--user time{color:rgba(255,255,255,.65)}
.sc__form{display:grid;gap:8px;padding:12px 14px;border-top:1px solid #ece5df;background:#fff}
.sc__form input,.sc__form textarea{width:100%;padding:12px;border:1.5px solid #ddd5cf;border-radius:10px;font:inherit;
  font-size:16px;background:#fff;color:var(--ink)}
.sc__form input:focus,.sc__form textarea:focus{outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
.sc__row{display:flex;gap:8px;align-items:flex-end}
.sc__row textarea{resize:none;max-height:110px}
.sc__send{flex:none;padding:12px 18px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;
  font-size:16px;font-weight:500;cursor:pointer}
.sc__send:disabled{opacity:.45;cursor:not-allowed}
.sc__err{margin:0;min-height:1.2em;font-size:14px;color:#b3261e}
@media (max-width:599px){.sc.is-open .sc__fab{display:none}}
@media (min-width:600px){
  .sc__panel{right:20px;bottom:90px;left:auto;width:370px;height:min(70svh,560px);border-radius:16px}
  .sc__fab{right:20px;bottom:20px}
}
`;

const sameThread = (a, b) =>
  a.length === b.length && a.at(-1)?.id === b.at(-1)?.id;

export default function ChatButton() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seen, setSeen] = useState(readSeen);
  const endRef = useRef(null);

  const hasChat = Boolean(getChatToken()) || Boolean(session);
  const needsIdentity = !session && !getChatToken();

  const load = useCallback(async () => {
    try {
      const { data } = await getMyChatRequest();
      setMessages((prev) =>
        sameThread(prev, data.messages) ? prev : data.messages,
      );
    } catch {
      /* keep what we have */
    }
  }, []);

  // Poll fast while open, slowly in the background (to show the "new reply" dot).
  useEffect(() => {
    if (!open && !hasChat) return;
    load();
    const t = setInterval(
      () => {
        if (!document.hidden) load();
      },
      open ? 4000 : 20000,
    );
    return () => clearInterval(t);
  }, [open, hasChat, load]);

  const lastAdmin = [...messages].reverse().find((m) => m.from === "admin");
  const showDot =
    !open && lastAdmin && (!seen || new Date(lastAdmin.at) > new Date(seen));

  useEffect(() => {
    if (open && lastAdmin && lastAdmin.at !== seen) {
      setSeen(lastAdmin.at);
      writeSeen(lastAdmin.at);
    }
  }, [open, lastAdmin, seen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [open, messages.length]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || busy) return;
    if (needsIdentity && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setError("");
    setBusy(true);
    const temp = {
      id: `tmp-${Date.now()}`,
      from: "user",
      text: body,
      at: new Date().toISOString(),
    };
    setMessages((m) => [...m, temp]);
    setText("");

    try {
      const { data } = await sendChatRequest({
        text: body,
        name: name.trim(),
        email: email.trim(),
      });
      if (data.token) saveChatToken(data.token);
      await load();
    } catch (err) {
      setMessages((m) => m.filter((x) => x.id !== temp.id));
      setText(body);
      setError(errorMessage(err));
    }
    setBusy(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) send(e);
  };

  return (
    <div className={`sc${open ? " is-open" : ""}`}>
      <style>{css}</style>

      {open && (
        <div className="sc__panel" role="dialog" aria-label="Chat with support">
          <div className="sc__head">
            <div>
              <strong>Chat with us</strong>
              <span>We usually reply within a few hours</span>
            </div>
            <button
              type="button"
              className="sc__x"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="sc__msgs" role="log" aria-live="polite">
            <div className="sc__msg">
              <p>
                Hello! 👋 How can we help you today? Send us a message and we
                will reply here.
              </p>
            </div>
            {messages.map((m) => (
              <div key={m.id} className={`sc__msg sc__msg--${m.from}`}>
                <p>{m.text}</p>
                <time dateTime={m.at}>{clock(m.at)}</time>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form className="sc__form" onSubmit={send}>
            {needsIdentity && (
              <>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  autoComplete="name"
                  maxLength={80}
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email (optional, so we can reach you)"
                  aria-label="Email (optional)"
                  autoComplete="email"
                  maxLength={200}
                />
              </>
            )}
            <div className="sc__row">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your message…"
                aria-label="Message"
                rows={1}
                maxLength={1000}
              />
              <button
                type="submit"
                className="sc__send"
                disabled={!text.trim() || busy}
              >
                Send
              </button>
            </div>
            <p className="sc__err" role="alert">
              {error}
            </p>
          </form>
        </div>
      )}

      <button
        type="button"
        className="sc__fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 5h16v11H9l-5 4V5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        {showDot && <span className="sc__dot" aria-hidden="true" />}
      </button>
    </div>
  );
}
