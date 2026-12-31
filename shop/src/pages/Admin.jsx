// // import { useState } from "react";
// // import { AddOutfit, Catalog } from "../components/AdminOutfits.jsx";
// // import { Users, Orders } from "../components/AdminPeople.jsx";
// // import AdminChat from "../components/AdminChat.jsx";
// // import AdminOverview from "../components/AdminOverview.jsx";
// // import { signOut } from "../data/authStore.js";
// // import { useChats } from "../data/chatStore.js";

// // const css = `
// // .ad{min-height:100svh;background:#f6f3f0;color:var(--ink)}
// // .ad *{box-sizing:border-box}
// // .ad__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:var(--brand);color:#fff}
// // .ad__brand{font-family:var(--font-serif);font-size:22px}
// // .ad__bar-actions{display:flex;gap:16px;align-items:center;font-size:15px}
// // .ad__bar-actions a,.ad__bar-actions button{border:0;background:none;color:#fff;font:inherit;text-decoration:underline;cursor:pointer;padding:0}
// // .ad__nav{display:flex;gap:8px;overflow-x:auto;padding:12px 16px;background:#fff;border-bottom:1px solid #e6dfd9;position:sticky;top:0;z-index:5}
// // .ad__tab{flex:none;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:0;border-radius:999px;
// //   background:transparent;font:inherit;font-size:16px;color:var(--ink);cursor:pointer}
// // .ad__tab:hover{background:#f1ece8}
// // .ad__tab.is-active{background:var(--ink);color:#fff}
// // .ad__badge{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--pink);color:#fff;
// //   font-size:12px;font-weight:600;display:inline-grid;place-items:center;flex:none}
// // .ad__main{width:100%;max-width:1000px;margin:0 auto;padding:20px 16px 64px;display:grid;gap:20px}
// // .ad__note{padding:12px 16px;border-radius:10px;background:#fff7e6;border:1px solid #f0dca8;font-size:14px;color:#6b5a1f}
// // .ad-card{padding:20px;border-radius:14px;background:#fff;border:1px solid #ece5df}
// // .ad-h{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
// // .ad-muted{color:#7a736e;font-size:15px}
// // .ad-form{display:grid;gap:18px}
// // .ad-field{display:grid;gap:6px}
// // .ad-field label,.ad-label{font-size:15px;font-weight:600}
// // .ad-field input,.ad-field select,.ad-field textarea,.ad-tools input[type=search],.ch__form input,.ad-gate input{
// //   width:100%;padding:13px 14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
// // .ad-field input:focus,.ad-field select:focus,.ad-field textarea:focus,.ad-tools input:focus,.ch__form input:focus,.ad-gate input:focus{
// //   outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
// // .ad-seg{display:grid;grid-template-columns:1fr 1fr;border:1.5px solid #ddd5cf;border-radius:10px;overflow:hidden}
// // .ad-seg button{padding:13px 10px;border:0;background:#fff;font:inherit;font-size:15px;cursor:pointer}
// // .ad-seg button.is-active{background:var(--ink);color:#fff}
// // .ad-chips{display:flex;flex-wrap:wrap;gap:8px}
// // .ad-chips button{min-width:48px;padding:10px 14px;border:1.5px solid #d0c9c3;border-radius:8px;background:#fff;font:inherit;cursor:pointer}
// // .ad-chips button.is-active{background:var(--ink);border-color:var(--ink);color:#fff}
// // .ad-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
// // .ad-photo{position:relative;aspect-ratio:3/4;border-radius:10px;overflow:hidden;background:#eee}
// // .ad-photo img{width:100%;height:100%;object-fit:cover}
// // .ad-photo button{position:absolute;top:4px;right:4px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:18px;line-height:1;cursor:pointer}
// // .ad-photo--add{display:grid;place-items:center;border:2px dashed #cbbfb6;background:#faf7f4;cursor:pointer;font-size:32px;color:#8a7f77}
// // .ad-btn{padding:14px 24px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:16px;font-weight:500;cursor:pointer}
// // .ad-btn:disabled{opacity:.45;cursor:not-allowed}
// // .ad-tag{padding:4px 10px;border-radius:999px;background:#f1ece8;color:#7a736e;font-size:12px}
// // .ad-link.ad-link--ok{color:#2e7d32}
// // .ad-link{border:0;background:none;padding:6px;color:#b3261e;font:inherit;font-size:15px;text-decoration:underline;cursor:pointer}
// // .ad-msg{margin:0;min-height:1.4em;font-size:15px;color:#2e7d32}
// // .ad-msg.is-error{color:#b3261e}
// // .ad-list{margin:0;padding:0;list-style:none;display:grid;gap:14px}
// // .ad-row{display:flex;align-items:center;gap:14px}
// // .ad-row__body{flex:1;min-width:0;display:grid;gap:2px}
// // .ad-thumb{width:56px;aspect-ratio:3/4;border-radius:8px;object-fit:cover;background:#eee}
// // .ad-tools{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-bottom:16px}
// // .ad-tools input[type=search]{flex:1;min-width:200px}
// // .ad-check{display:inline-flex;gap:8px;align-items:center;font-size:15px}
// // .ad-scroll{overflow-x:auto}
// // .ad-table{width:100%;border-collapse:collapse;font-size:15px;min-width:560px}
// // .ad-table th{text-align:left;padding:10px 12px;background:#faf7f4;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#7a736e}
// // .ad-table td{padding:12px;border-bottom:1px solid #f0eae5}
// // .ad-order{padding:16px;border:1px solid #ece5df;border-radius:12px;display:grid;gap:6px}
// // .ad-order__top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
// // .ad-order__who{margin:0;font-size:15px}
// // .ad-order p{margin:0}
// // .ad-status{padding:8px 12px;border-radius:999px;border:1.5px solid #ddd5cf;font:inherit;font-size:14px;background:#fff}
// // .ad-status--pending{background:#fff4e0;border-color:#f0cf8a}
// // .ad-status--confirmed,.ad-status--inprogress{background:#e8f1ff;border-color:#a9c6f5}
// // .ad-status--delivered{background:#e6f5e9;border-color:#a5d6ae}
// // .ad-status--cancelled{background:#fdeaea;border-color:#f1b5b5}
// // .ad-items{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:4px;font-size:15px}
// // .ad-items li{display:flex;justify-content:space-between;gap:12px}
// // .ad-total{display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid #f0eae5;font-size:16px}
// // .ad-gate{min-height:100svh;display:grid;place-items:center;padding:20px;background:#f6f3f0}
// // .ad-gate form{width:100%;max-width:380px;padding:32px 24px;border-radius:16px;background:#fff;display:grid;gap:16px;border:1px solid #ece5df}
// // .ad-gate h1{margin:0;font-family:var(--font-serif);font-weight:500;font-size:30px;text-align:center}
// // .ad-gate p{margin:0;min-height:1.4em;color:#b3261e;font-size:15px}
// // .ch{padding:0;display:grid;min-height:70svh;overflow:hidden}
// // .ch__list{padding:16px;display:grid;gap:6px;align-content:start;border-bottom:1px solid #ece5df}
// // .ch__list .ad-h{margin-bottom:8px}
// // .ch__item{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;border-radius:10px;background:transparent;text-align:left;font:inherit;cursor:pointer}
// // .ch__item:hover,.ch__item.is-active{background:#f6f1ed}
// // .ch__avatar{flex:none;width:42px;height:42px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:600}
// // .ch__meta{flex:1;min-width:0;display:grid;gap:2px}
// // .ch__preview{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#7a736e;font-size:14px}
// // .ch__thread{display:none;flex-direction:column;min-height:70svh}
// // .ch.is-thread .ch__list{display:none}
// // .ch.is-thread .ch__thread{display:flex}
// // .ch__head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #ece5df}
// // .ch__back{border:0;background:none;font-size:22px;cursor:pointer;padding:4px 8px}
// // .ch__msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;max-height:60svh;background:#faf7f4}
// // .ch__msg{max-width:80%;padding:10px 14px;border-radius:16px;background:#fff;border:1px solid #ece5df}
// // .ch__msg p{margin:0 0 4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}
// // .ch__msg time{font-size:12px;color:#8a837d}
// // .ch__msg--admin{align-self:flex-end;background:var(--ink);border-color:var(--ink);color:#fff}
// // .ch__msg--admin time{color:rgba(255,255,255,.65)}
// // .ch__form{display:flex;gap:10px;padding:12px 16px;border-top:1px solid #ece5df}
// // .ch__empty{margin:auto;padding:24px;color:#7a736e;text-align:center}
// // @media (min-width:900px){
// //   .ad__layout{display:grid;grid-template-columns:230px 1fr;align-items:start}
// //   .ad__nav{flex-direction:column;overflow:visible;padding:20px 14px;border-bottom:0;border-right:1px solid #e6dfd9;min-height:calc(100svh - 58px)}
// //   .ad__tab{width:100%;border-radius:10px;justify-content:space-between}
// //   .ad__main{padding:32px 32px 80px}
// //   .ad-card{padding:28px}
// //   .ch{grid-template-columns:320px 1fr}
// //   .ch__list{border-bottom:0;border-right:1px solid #ece5df}
// //   .ch__thread{display:flex}
// //   .ch.is-thread .ch__list{display:grid}
// //   .ch__back{display:none}
// // }
// // `;
// // const TABS = [
// //   ["overview", "Overview"],
// //   ["add", "Add outfit"],
// //   ["catalog", "Catalog"],
// //   ["users", "Users"],
// //   ["orders", "Orders"],
// //   ["chat", "Chat"],
// // ];

// // export default function Admin() {
// //   const [tab, setTab] = useState("overview");
// //   const chats = useChats();
// //   const unread = chats.reduce((n, c) => n + (c.unread || 0), 0);

// //   const leave = async () => {
// //     await signOut();
// //     window.location.hash = "#/";
// //   };

// //   return (
// //     <div className="ad">
// //       <style>{css}</style>

// //       <header className="ad__bar">
// //         <span className="ad__brand">TIARAEL Admin</span>
// //         <div className="ad__bar-actions">
// //           <a href="#/">View site</a>
// //           <button type="button" onClick={leave}>
// //             Sign out
// //           </button>
// //         </div>
// //       </header>

// //       <div className="ad__layout">
// //         <nav className="ad__nav" aria-label="Admin sections">
// //           {TABS.map(([id, label]) => (
// //             <button
// //               key={id}
// //               type="button"
// //               className={`ad__tab${tab === id ? " is-active" : ""}`}
// //               aria-current={tab === id ? "page" : undefined}
// //               onClick={() => setTab(id)}
// //             >
// //               {label}
// //               {id === "chat" && unread > 0 && <span className="ad__badge">{unread}</span>}
// //             </button>
// //           ))}
// //         </nav>

// //         <main className="ad__main">
// //           {tab === "overview" && <AdminOverview />}
// //           {tab === "add" && <AddOutfit onSaved={() => setTab("catalog")} />}
// //           {tab === "catalog" && <Catalog />}
// //           {tab === "users" && <Users />}
// //           {tab === "orders" && <Orders />}
// //           {tab === "chat" && <AdminChat />}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import { AddOutfit, Catalog } from "../components/AdminOutfits.jsx";
// import { Users, Orders } from "../components/AdminPeople.jsx";
// import AdminChat from "../components/AdminChat.jsx";
// import AdminOverview from "../components/AdminOverview.jsx";
// import AdminBlog from "../components/AdminBlog.jsx";
// import { signOut } from "../data/authStore.js";
// // import { useChats } from "../data/chatStore.js";
// import { useAdminChats } from "../data/chatStore.js";

// const css = `
// .ad{min-height:100svh;background:#f6f3f0;color:var(--ink)}
// .ad *{box-sizing:border-box}
// .ad__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:var(--brand);color:#fff}
// .ad__brand{font-family:var(--font-serif);font-size:22px}
// .ad__bar-actions{display:flex;gap:16px;align-items:center;font-size:15px}
// .ad__bar-actions a,.ad__bar-actions button{border:0;background:none;color:#fff;font:inherit;text-decoration:underline;cursor:pointer;padding:0}
// .ad__nav{display:flex;gap:8px;overflow-x:auto;padding:12px 16px;background:#fff;border-bottom:1px solid #e6dfd9;position:sticky;top:0;z-index:5}
// .ad__tab{flex:none;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:0;border-radius:999px;
//   background:transparent;font:inherit;font-size:16px;color:var(--ink);cursor:pointer}
// .ad__tab:hover{background:#f1ece8}
// .ad__tab.is-active{background:var(--ink);color:#fff}
// .ad__badge{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--pink);color:#fff;
//   font-size:12px;font-weight:600;display:inline-grid;place-items:center;flex:none}
// .ad__main{width:100%;max-width:1000px;margin:0 auto;padding:20px 16px 64px;display:grid;gap:20px}
// .ad__note{padding:12px 16px;border-radius:10px;background:#fff7e6;border:1px solid #f0dca8;font-size:14px;color:#6b5a1f}
// .ad-card{padding:20px;border-radius:14px;background:#fff;border:1px solid #ece5df}
// .ad-h{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
// .ad-muted{color:#7a736e;font-size:15px}
// .ad-form{display:grid;gap:18px}
// .ad-field{display:grid;gap:6px}
// .ad-field label,.ad-label{font-size:15px;font-weight:600}
// .ad-field input,.ad-field select,.ad-field textarea,.ad-tools input[type=search],.ch__form input,.ad-gate input{
//   width:100%;padding:13px 14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
// .ad-field input:focus,.ad-field select:focus,.ad-field textarea:focus,.ad-tools input:focus,.ch__form input:focus,.ad-gate input:focus{
//   outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
// .ad-seg{display:grid;grid-template-columns:1fr 1fr;border:1.5px solid #ddd5cf;border-radius:10px;overflow:hidden}
// .ad-seg button{padding:13px 10px;border:0;background:#fff;font:inherit;font-size:15px;cursor:pointer}
// .ad-seg button.is-active{background:var(--ink);color:#fff}
// .ad-chips{display:flex;flex-wrap:wrap;gap:8px}
// .ad-chips button{min-width:48px;padding:10px 14px;border:1.5px solid #d0c9c3;border-radius:8px;background:#fff;font:inherit;cursor:pointer}
// .ad-chips button.is-active{background:var(--ink);border-color:var(--ink);color:#fff}
// .ad-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
// .ad-photo{position:relative;aspect-ratio:3/4;border-radius:10px;overflow:hidden;background:#eee}
// .ad-photo img{width:100%;height:100%;object-fit:cover}
// .ad-photo button{position:absolute;top:4px;right:4px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:18px;line-height:1;cursor:pointer}
// .ad-photo--add{display:grid;place-items:center;border:2px dashed #cbbfb6;background:#faf7f4;cursor:pointer;font-size:32px;color:#8a7f77}
// .ad-btn{padding:14px 24px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:16px;font-weight:500;cursor:pointer}
// .ad-btn:disabled{opacity:.45;cursor:not-allowed}
// .ad-tag{padding:4px 10px;border-radius:999px;background:#f1ece8;color:#7a736e;font-size:12px}
// .ad-link.ad-link--ok{color:#2e7d32}
// .ad-link{border:0;background:none;padding:6px;color:#b3261e;font:inherit;font-size:15px;text-decoration:underline;cursor:pointer}
// .ad-msg{margin:0;min-height:1.4em;font-size:15px;color:#2e7d32}
// .ad-msg.is-error{color:#b3261e}
// .ad-list{margin:0;padding:0;list-style:none;display:grid;gap:14px}
// .ad-row{display:flex;align-items:center;gap:14px}
// .ad-row__body{flex:1;min-width:0;display:grid;gap:2px}
// .ad-thumb{width:56px;aspect-ratio:3/4;border-radius:8px;object-fit:cover;background:#eee}
// .ad-tools{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-bottom:16px}
// .ad-tools input[type=search]{flex:1;min-width:200px}
// .ad-check{display:inline-flex;gap:8px;align-items:center;font-size:15px}
// .ad-scroll{overflow-x:auto}
// .ad-table{width:100%;border-collapse:collapse;font-size:15px;min-width:560px}
// .ad-table th{text-align:left;padding:10px 12px;background:#faf7f4;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#7a736e}
// .ad-table td{padding:12px;border-bottom:1px solid #f0eae5}
// .ad-order{padding:16px;border:1px solid #ece5df;border-radius:12px;display:grid;gap:6px}
// .ad-order__top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
// .ad-order__who{margin:0;font-size:15px}
// .ad-order p{margin:0}
// .ad-status{padding:8px 12px;border-radius:999px;border:1.5px solid #ddd5cf;font:inherit;font-size:14px;background:#fff}
// .ad-status--pending{background:#fff4e0;border-color:#f0cf8a}
// .ad-status--confirmed,.ad-status--inprogress{background:#e8f1ff;border-color:#a9c6f5}
// .ad-status--delivered{background:#e6f5e9;border-color:#a5d6ae}
// .ad-status--cancelled{background:#fdeaea;border-color:#f1b5b5}
// .ad-items{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:4px;font-size:15px}
// .ad-items li{display:flex;justify-content:space-between;gap:12px}
// .ad-total{display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid #f0eae5;font-size:16px}
// .ad-gate{min-height:100svh;display:grid;place-items:center;padding:20px;background:#f6f3f0}
// .ad-gate form{width:100%;max-width:380px;padding:32px 24px;border-radius:16px;background:#fff;display:grid;gap:16px;border:1px solid #ece5df}
// .ad-gate h1{margin:0;font-family:var(--font-serif);font-weight:500;font-size:30px;text-align:center}
// .ad-gate p{margin:0;min-height:1.4em;color:#b3261e;font-size:15px}
// .ch{padding:0;display:grid;min-height:70svh;overflow:hidden}
// .ch__list{padding:16px;display:grid;gap:6px;align-content:start;border-bottom:1px solid #ece5df}
// .ch__list .ad-h{margin-bottom:8px}
// .ch__item{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;border-radius:10px;background:transparent;text-align:left;font:inherit;cursor:pointer}
// .ch__item:hover,.ch__item.is-active{background:#f6f1ed}
// .ch__avatar{flex:none;width:42px;height:42px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:600}
// .ch__meta{flex:1;min-width:0;display:grid;gap:2px}
// .ch__preview{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#7a736e;font-size:14px}
// .ch__thread{display:none;flex-direction:column;min-height:70svh}
// .ch.is-thread .ch__list{display:none}
// .ch.is-thread .ch__thread{display:flex}
// .ch__head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #ece5df}
// .ch__back{border:0;background:none;font-size:22px;cursor:pointer;padding:4px 8px}
// .ch__msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;max-height:60svh;background:#faf7f4}
// .ch__msg{max-width:80%;padding:10px 14px;border-radius:16px;background:#fff;border:1px solid #ece5df}
// .ch__msg p{margin:0 0 4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}
// .ch__msg time{font-size:12px;color:#8a837d}
// .ch__msg--admin{align-self:flex-end;background:var(--ink);border-color:var(--ink);color:#fff}
// .ch__msg--admin time{color:rgba(255,255,255,.65)}
// .ch__form{display:flex;gap:10px;padding:12px 16px;border-top:1px solid #ece5df}
// .ch__empty{margin:auto;padding:24px;color:#7a736e;text-align:center}
// @media (min-width:900px){
//   .ad__layout{display:grid;grid-template-columns:230px 1fr;align-items:start}
//   .ad__nav{flex-direction:column;overflow:visible;padding:20px 14px;border-bottom:0;border-right:1px solid #e6dfd9;min-height:calc(100svh - 58px)}
//   .ad__tab{width:100%;border-radius:10px;justify-content:space-between}
//   .ad__main{padding:32px 32px 80px}
//   .ad-card{padding:28px}
//   .ch{grid-template-columns:320px 1fr}
//   .ch__list{border-bottom:0;border-right:1px solid #ece5df}
//   .ch__thread{display:flex}
//   .ch.is-thread .ch__list{display:grid}
//   .ch__back{display:none}
// }
// `;

// const TABS = [
//   ["overview", "Overview"],
//   ["add", "Add outfit"],
//   ["catalog", "Catalog"],
//   ["blog", "Blog"],
//   ["users", "Users"],
//   ["orders", "Orders"],
//   ["chat", "Chat"],
// ];

// export default function Admin() {
//   const [tab, setTab] = useState("overview");
//   // const chats = useChats();
//   // const unread = chats.reduce((n, c) => n + (c.unread || 0), 0);
// const { unread } = useAdminChats();
//   const leave = async () => {
//     await signOut();
//     window.location.hash = "#/";
//   };

//   return (
//     <div className="ad">
//       <style>{css}</style>

//       <header className="ad__bar">
//         <span className="ad__brand">TIARAEL Admin</span>
//         <div className="ad__bar-actions">
//           <a href="#/">View site</a>
//           <button type="button" onClick={leave}>
//             Sign out
//           </button>
//         </div>
//       </header>

//       <div className="ad__layout">
//         <nav className="ad__nav" aria-label="Admin sections">
//           {TABS.map(([id, label]) => (
//             <button
//               key={id}
//               type="button"
//               className={`ad__tab${tab === id ? " is-active" : ""}`}
//               aria-current={tab === id ? "page" : undefined}
//               onClick={() => setTab(id)}
//             >
//               {label}
//               {id === "chat" && unread > 0 && (
//                 <span className="ad__badge">{unread}</span>
//               )}
//             </button>
//           ))}
//         </nav>

//         <main className="ad__main">
//           {tab === "overview" && <AdminOverview />}
//           {tab === "add" && <AddOutfit onSaved={() => setTab("catalog")} />}
//           {tab === "catalog" && <Catalog />}
//           {tab === "blog" && <AdminBlog />}
//           {tab === "users" && <Users />}
//           {tab === "orders" && <Orders />}
//           {tab === "chat" && <AdminChat />}
//         </main>
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import BrandLoader from "../components/BrandLoader.jsx";
// import StyleCard from "../components/StyleCard.jsx";
// import { CATEGORIES } from "../data/bespoke.js";
// import { useCatalog, refreshCatalog } from "../data/catalogStore.js";

// const css = `
// .cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
// .cat__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
// .cat__chips{margin-bottom:48px;justify-content:center}
// .cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
// .cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
// .cat-card__media{display:block;border-radius:14px;overflow:hidden;background:#eee;aspect-ratio:3/4}
// .cat-card__media img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
// .cat-card:hover .cat-card__media img{transform:scale(1.04)}
// .cat-card__name{margin:18px 0 20px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
// .cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
//   border-radius:6px;color:var(--pink);font-size:clamp(16px,4.4vw,20px);transition:background .2s,color .2s}
// .cat-card__btn:hover{background:var(--pink);color:#fff}
// .cat__cta{margin-top:96px;text-align:center}
// .cat__cta h2{margin:0 0 12px;font-family:var(--font-serif);font-weight:400;font-size:clamp(28px,7vw,40px)}
// .cat__cta p{margin:0 0 28px;color:#6f6a66;font-size:18px}
// @media (min-width:900px){
//   .cat{padding:72px 40px 120px}
//   .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
// }
// @media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
// @media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
// `;

// export default function Bespoke() {
//   const [cat, setCat] = useState("All");
//   const { styles, loaded } = useCatalog();

//   useEffect(() => {
//     refreshCatalog().catch((err) => {
//       console.error("Failed to refresh bespoke catalogue:", err);
//     });
//   }, []);

//   const shown =
//     cat === "All" ? styles : styles.filter((style) => style.category === cat);

//   return (
//     <section className="cat">
//       <style>{css}</style>

//       <h1 className="cat__title">Category: Bespoke</h1>

//       {!loaded && (
//         <div style={{ textAlign: "center", marginBottom: 24 }}>
//           <BrandLoader layout="inline" size="sm" />
//         </div>
//       )}

//       <div
//         className="chips cat__chips"
//         role="tablist"
//         aria-label="Filter styles"
//       >
//         {CATEGORIES.map((category) => (
//           <button
//             key={category}
//             type="button"
//             role="tab"
//             aria-selected={cat === category}
//             className={`chip${cat === category ? " is-active" : ""}`}
//             onClick={() => setCat(category)}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       <div className="cat__grid">
//         {shown.map((style) => (
//           <StyleCard key={style.id} style={style} />
//         ))}

//         {loaded && shown.length === 0 && (
//           <p className="cat__empty">No styles in this category yet.</p>
//         )}
//       </div>

//       <div className="cat__cta">
//         <h2>Don't see your dream piece?</h2>
//         <p>Tell us what you have in mind and we will sketch it with you.</p>
//         <a href="#/contact" className="btn btn--pink">
//           Start a custom order
//         </a>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { AddOutfit, Catalog } from "../components/AdminOutfits.jsx";
import { Users, Orders } from "../components/AdminPeople.jsx";
import AdminChat from "../components/AdminChat.jsx";
import AdminOverview from "../components/AdminOverview.jsx";
import AdminBlog from "../components/AdminBlog.jsx";
import { signOut } from "../data/authStore.js";
import { useAdminChats } from "../data/chatStore.js";

const css = `
.ad{min-height:100svh;background:#f6f3f0;color:var(--ink)}
.ad *{box-sizing:border-box}
.ad__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:var(--brand);color:#fff}
.ad__brand{font-family:var(--font-serif);font-size:22px}
.ad__bar-actions{display:flex;gap:16px;align-items:center;font-size:15px}
.ad__bar-actions a,.ad__bar-actions button{border:0;background:none;color:#fff;font:inherit;text-decoration:underline;cursor:pointer;padding:0}
.ad__nav{display:flex;gap:8px;overflow-x:auto;padding:12px 16px;background:#fff;border-bottom:1px solid #e6dfd9;position:sticky;top:0;z-index:5}
.ad__tab{flex:none;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:0;border-radius:999px;
  background:transparent;font:inherit;font-size:16px;color:var(--ink);cursor:pointer}
.ad__tab:hover{background:#f1ece8}
.ad__tab.is-active{background:var(--ink);color:#fff}
.ad__badge{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--pink);color:#fff;
  font-size:12px;font-weight:600;display:inline-grid;place-items:center;flex:none}
.ad__main{width:100%;max-width:1000px;margin:0 auto;padding:20px 16px 64px;display:grid;gap:20px}
.ad__note{padding:12px 16px;border-radius:10px;background:#fff7e6;border:1px solid #f0dca8;font-size:14px;color:#6b5a1f}
.ad-card{padding:20px;border-radius:14px;background:#fff;border:1px solid #ece5df}
.ad-h{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
.ad-muted{color:#7a736e;font-size:15px}
.ad-form{display:grid;gap:18px}
.ad-field{display:grid;gap:6px}
.ad-field label,.ad-label{font-size:15px;font-weight:600}
.ad-field input,.ad-field select,.ad-field textarea,.ad-tools input[type=search],.ch__form input,.ad-gate input{
  width:100%;padding:13px 14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
.ad-field input:focus,.ad-field select:focus,.ad-field textarea:focus,.ad-tools input:focus,.ch__form input:focus,.ad-gate input:focus{
  outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
.ad-seg{display:grid;grid-template-columns:1fr 1fr;border:1.5px solid #ddd5cf;border-radius:10px;overflow:hidden}
.ad-seg button{padding:13px 10px;border:0;background:#fff;font:inherit;font-size:15px;cursor:pointer}
.ad-seg button.is-active{background:var(--ink);color:#fff}
.ad-chips{display:flex;flex-wrap:wrap;gap:8px}
.ad-chips button{min-width:48px;padding:10px 14px;border:1.5px solid #d0c9c3;border-radius:8px;background:#fff;font:inherit;cursor:pointer}
.ad-chips button.is-active{background:var(--ink);border-color:var(--ink);color:#fff}
.ad-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
.ad-photo{position:relative;aspect-ratio:3/4;border-radius:10px;overflow:hidden;background:#eee}
.ad-photo img{width:100%;height:100%;object-fit:cover}
.ad-photo button{position:absolute;top:4px;right:4px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:18px;line-height:1;cursor:pointer}
.ad-photo--add{display:grid;place-items:center;border:2px dashed #cbbfb6;background:#faf7f4;cursor:pointer;font-size:32px;color:#8a7f77}
.ad-btn{padding:14px 24px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:16px;font-weight:500;cursor:pointer}
.ad-btn:disabled{opacity:.45;cursor:not-allowed}
.ad-tag{padding:4px 10px;border-radius:999px;background:#f1ece8;color:#7a736e;font-size:12px}
.ad-link.ad-link--ok{color:#2e7d32}
.ad-link{border:0;background:none;padding:6px;color:#b3261e;font:inherit;font-size:15px;text-decoration:underline;cursor:pointer}
.ad-msg{margin:0;min-height:1.4em;font-size:15px;color:#2e7d32}
.ad-msg.is-error{color:#b3261e}
.ad-list{margin:0;padding:0;list-style:none;display:grid;gap:14px}
.ad-row{display:flex;align-items:center;gap:14px}
.ad-row__body{flex:1;min-width:0;display:grid;gap:2px}
.ad-thumb{width:56px;aspect-ratio:3/4;border-radius:8px;object-fit:cover;background:#eee}
.ad-tools{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-bottom:16px}
.ad-tools input[type=search]{flex:1;min-width:200px}
.ad-check{display:inline-flex;gap:8px;align-items:center;font-size:15px}
.ad-scroll{overflow-x:auto}
.ad-table{width:100%;border-collapse:collapse;font-size:15px;min-width:560px}
.ad-table th{text-align:left;padding:10px 12px;background:#faf7f4;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#7a736e}
.ad-table td{padding:12px;border-bottom:1px solid #f0eae5}
.ad-order{padding:16px;border:1px solid #ece5df;border-radius:12px;display:grid;gap:6px}
.ad-order__top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.ad-order__who{margin:0;font-size:15px}
.ad-order p{margin:0}
.ad-status{padding:8px 12px;border-radius:999px;border:1.5px solid #ddd5cf;font:inherit;font-size:14px;background:#fff}
.ad-status--pending{background:#fff4e0;border-color:#f0cf8a}
.ad-status--confirmed,.ad-status--inprogress{background:#e8f1ff;border-color:#a9c6f5}
.ad-status--delivered{background:#e6f5e9;border-color:#a5d6ae}
.ad-status--cancelled{background:#fdeaea;border-color:#f1b5b5}
.ad-items{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:4px;font-size:15px}
.ad-items li{display:flex;justify-content:space-between;gap:12px}
.ad-total{display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid #f0eae5;font-size:16px}
.ch{padding:0;display:grid;min-height:70svh;overflow:hidden}
.ch__list{padding:16px;display:grid;gap:6px;align-content:start;border-bottom:1px solid #ece5df}
.ch__list .ad-h{margin-bottom:8px}
.ch__item{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;border-radius:10px;background:transparent;text-align:left;font:inherit;cursor:pointer}
.ch__item:hover,.ch__item.is-active{background:#f6f1ed}
.ch__avatar{flex:none;width:42px;height:42px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:600}
.ch__meta{flex:1;min-width:0;display:grid;gap:2px}
.ch__preview{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#7a736e;font-size:14px}
.ch__thread{display:none;flex-direction:column;min-height:70svh}
.ch.is-thread .ch__list{display:none}
.ch.is-thread .ch__thread{display:flex}
.ch__head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #ece5df}
.ch__back{border:0;background:none;font-size:22px;cursor:pointer;padding:4px 8px}
.ch__msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;max-height:60svh;background:#faf7f4}
.ch__msg{max-width:80%;padding:10px 14px;border-radius:16px;background:#fff;border:1px solid #ece5df}
.ch__msg p{margin:0 0 4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}
.ch__msg time{font-size:12px;color:#8a837d}
.ch__msg--admin{align-self:flex-end;background:var(--ink);border-color:var(--ink);color:#fff}
.ch__msg--admin time{color:rgba(255,255,255,.65)}
.ch__form{display:flex;gap:10px;padding:12px 16px;border-top:1px solid #ece5df}
.ch__empty{margin:auto;padding:24px;color:#7a736e;text-align:center}
@media (min-width:900px){
  .ad__layout{display:grid;grid-template-columns:230px 1fr;align-items:start}
  .ad__nav{flex-direction:column;overflow:visible;padding:20px 14px;border-bottom:0;border-right:1px solid #e6dfd9;min-height:calc(100svh - 58px)}
  .ad__tab{width:100%;border-radius:10px;justify-content:space-between}
  .ad__main{padding:32px 32px 80px}
  .ad-card{padding:28px}
  .ch{grid-template-columns:320px 1fr}
  .ch__list{border-bottom:0;border-right:1px solid #ece5df}
  .ch__thread{display:flex}
  .ch.is-thread .ch__list{display:grid}
  .ch__back{display:none}
}
`;

const TABS = [
  ["overview", "Overview"],
  ["add", "Add outfit"],
  ["catalog", "Catalog"],
  ["blog", "Blog"],
  ["users", "Users"],
  ["orders", "Orders"],
  ["chat", "Chat"],
];

export default function Admin() {
  const [tab, setTab] = useState("overview");
  const { unread } = useAdminChats();

  const leave = async () => {
    await signOut();
    window.location.hash = "#/admin/login";
  };

  return (
    <div className="ad">
      <style>{css}</style>

      <header className="ad__bar">
        <span className="ad__brand">TIARAEL Admin</span>
        <div className="ad__bar-actions">
          <a href="#/">View site</a>
          <button type="button" onClick={leave}>
            Sign out
          </button>
        </div>
      </header>

      <div className="ad__layout">
        <nav className="ad__nav" aria-label="Admin sections">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`ad__tab${tab === id ? " is-active" : ""}`}
              aria-current={tab === id ? "page" : undefined}
              onClick={() => setTab(id)}
            >
              {label}
              {id === "chat" && unread > 0 && (
                <span className="ad__badge">{unread}</span>
              )}
            </button>
          ))}
        </nav>

        <main className="ad__main">
          {tab === "overview" && <AdminOverview />}
          {tab === "add" && <AddOutfit onSaved={() => setTab("catalog")} />}
          {tab === "catalog" && <Catalog />}
          {tab === "blog" && <AdminBlog />}
          {tab === "users" && <Users />}
          {tab === "orders" && <Orders />}
          {tab === "chat" && <AdminChat />}
        </main>
      </div>
    </div>
  );
}