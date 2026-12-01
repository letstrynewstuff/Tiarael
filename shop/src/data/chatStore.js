// import { useEffect, useState } from "react";

// const KEY = "tiarael.chats";
// const EVT = "tiarael:chats";

// function read() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY)) ?? [];
//   } catch {
//     return [];
//   }
// }

// function write(chats) {
//   try {
//     localStorage.setItem(KEY, JSON.stringify(chats));
//     window.dispatchEvent(new Event(EVT));
//   } catch {
//     /* storage full or blocked */
//   }
// }

// export function useChats() {
//   const [chats, setChats] = useState(read);
//   useEffect(() => {
//     const sync = () => setChats(read());
//     window.addEventListener(EVT, sync);
//     window.addEventListener("storage", sync);
//     return () => {
//       window.removeEventListener(EVT, sync);
//       window.removeEventListener("storage", sync);
//     };
//   }, []);
//   return chats;
// }

// export function sendAdminMessage(id, text) {
//   write(
//     read().map((c) =>
//       c.id === id
//         ? {
//             ...c,
//             messages: [
//               ...c.messages,
//               { from: "admin", text, at: new Date().toISOString() },
//             ],
//           }
//         : c,
//     ),
//   );
// }

// export function markChatRead(id) {
//   const chats = read();
//   if (!chats.some((c) => c.id === id && c.unread > 0)) return;
//   write(chats.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
// }

// /** For the visitor-side chat widget. */
// export function addUserMessage(id, name, text) {
//   const chats = read();
//   const msg = { from: "user", text, at: new Date().toISOString() };
//   const next = chats.some((c) => c.id === id)
//     ? chats.map((c) =>
//         c.id === id
//           ? {
//               ...c,
//               unread: (c.unread || 0) + 1,
//               messages: [...c.messages, msg],
//             }
//           : c,
//       )
//     : [{ id, name, unread: 1, messages: [msg] }, ...chats];
//   write(next);
// }

import { useSyncExternalStore } from "react";
import { getChatsRequest } from "../api/adminApi.js";
import { errorMessage } from "../api/axios.js";

let state = { chats: [], loaded: false, error: "" };
const listeners = new Set();
let timer = null;

const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

export async function refreshAdminChats() {
  try {
    const { data } = await getChatsRequest();
    setState({ chats: data.chats, loaded: true, error: "" });
  } catch (err) {
    setState({ loaded: true, error: errorMessage(err) });
  }
}

// Polling only runs while something (the Admin page) is subscribed.
const subscribe = (l) => {
  listeners.add(l);
  if (listeners.size === 1) {
    refreshAdminChats();
    timer = setInterval(() => {
      if (!document.hidden) refreshAdminChats();
    }, 8000);
  }
  return () => {
    listeners.delete(l);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = null;
    }
  };
};

/** { chats, loaded, error, unread } for the admin. Shared by the tab badge and the chat tab. */
export function useAdminChats() {
  const s = useSyncExternalStore(subscribe, () => state);
  const unread = s.chats.reduce((n, c) => n + (c.unread || 0), 0);
  return { ...s, unread };
}