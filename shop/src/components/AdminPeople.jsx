// import { useEffect, useRef, useState } from "react";
// import { CATEGORIES } from "../data/bespoke.js";
// import { formatPrice } from "../data/products.js";
// import { useCatalog, refreshCatalog, BUILT_IN } from "../data/catalogStore.js";
// import {
//   createOutfitRequest,
//   deleteOutfitRequest,
//   hideBuiltInRequest,
//   restoreBuiltInRequest,
// } from "../api/adminApi.js";
// import { errorMessage } from "../api/axios.js";

// const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
// const BESPOKE_CATS = CATEGORIES.filter((c) => c !== "All");
// const MAX_BYTES = 10 * 1024 * 1024;

// export function AddOutfit({ onSaved }) {
//   const [type, setType] = useState("collection");
//   const [photos, setPhotos] = useState([]); // [{ file, preview }]
//   const [sizes, setSizes] = useState(["S", "M", "L"]);
//   const [busy, setBusy] = useState(false);
//   const [msg, setMsg] = useState({ text: "", error: false });
//   const photosRef = useRef(photos);
//   photosRef.current = photos;

//   const max = type === "collection" ? 4 : 1;

//   // free preview URLs when leaving the page
//   useEffect(
//     () => () =>
//       photosRef.current.forEach((p) => URL.revokeObjectURL(p.preview)),
//     [],
//   );

//   const switchType = (t) => {
//     setType(t);
//     const limit = t === "collection" ? 4 : 1;
//     setPhotos((cur) => {
//       cur.slice(limit).forEach((p) => URL.revokeObjectURL(p.preview));
//       return cur.slice(0, limit);
//     });
//   };

//   const onFiles = (e) => {
//     const picked = [...e.target.files];
//     e.target.value = "";
//     setMsg({ text: "", error: false });

//     const valid = picked.filter(
//       (f) => f.type.startsWith("image/") && f.size <= MAX_BYTES,
//     );
//     if (valid.length < picked.length)
//       setMsg({
//         text: "Some files were skipped (images under 10 MB only).",
//         error: true,
//       });

//     setPhotos((cur) => [
//       ...cur,
//       ...valid
//         .slice(0, max - cur.length)
//         .map((file) => ({ file, preview: URL.createObjectURL(file) })),
//     ]);
//   };

//   const removePhoto = (i) =>
//     setPhotos((cur) => {
//       URL.revokeObjectURL(cur[i].preview);
//       return cur.filter((_, n) => n !== i);
//     });

//   const toggleSize = (s) =>
//     setSizes((cur) =>
//       cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
//     );

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const d = Object.fromEntries(new FormData(form));
//     if (!photos.length)
//       return setMsg({ text: "Please add at least one photo.", error: true });
//     if (type === "collection" && !sizes.length)
//       return setMsg({ text: "Choose at least one size.", error: true });

//     const fd = new FormData();
//     fd.append("type", type);
//     fd.append("name", d.name.trim());
//     fd.append("description", d.description.trim());
//     if (type === "collection") {
//       fd.append("price", d.price);
//       fd.append("sizes", JSON.stringify(sizes));
//     } else {
//       fd.append("category", d.category);
//     }
//     photos.forEach((p) => fd.append("images", p.file));

//     setBusy(true);
//     setMsg({ text: "Uploading…", error: false });
//     try {
//       const { data } = await createOutfitRequest(fd);
//       photos.forEach((p) => URL.revokeObjectURL(p.preview));
//       form.reset();
//       setPhotos([]);
//       setSizes(["S", "M", "L"]);
//       setMsg({
//         text: `"${data.outfit.name}" was added to ${type === "collection" ? "the Collection" : "Bespoke"}.`,
//         error: false,
//       });
//       await refreshCatalog();
//       onSaved?.();
//     } catch (err) {
//       setMsg({ text: errorMessage(err), error: true });
//     }
//     setBusy(false);
//   };

//   return (
//     <div className="ad-card">
//       <h2 className="ad-h">Add an outfit</h2>

//       <form className="ad-form" onSubmit={onSubmit}>
//         <div
//           className="ad-seg"
//           role="radiogroup"
//           aria-label="Where should it appear?"
//         >
//           {[
//             ["collection", "Collection (with price)"],
//             ["bespoke", "Bespoke"],
//           ].map(([v, label]) => (
//             <button
//               key={v}
//               type="button"
//               role="radio"
//               aria-checked={type === v}
//               className={type === v ? "is-active" : ""}
//               onClick={() => switchType(v)}
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         <div className="ad-field">
//           <label htmlFor="o-name">Outfit name</label>
//           <input id="o-name" name="name" required maxLength={60} />
//         </div>

//         {type === "collection" ? (
//           <div className="ad-field">
//             <label htmlFor="o-price">Price (USD)</label>
//             <input
//               id="o-price"
//               name="price"
//               type="number"
//               min="1"
//               step="1"
//               required
//             />
//           </div>
//         ) : (
//           <div className="ad-field">
//             <label htmlFor="o-cat">Category</label>
//             <select id="o-cat" name="category" defaultValue={BESPOKE_CATS[0]}>
//               {BESPOKE_CATS.map((c) => (
//                 <option key={c}>{c}</option>
//               ))}
//             </select>
//           </div>
//         )}

//         <div className="ad-field">
//           <label htmlFor="o-desc">Description</label>
//           <textarea
//             id="o-desc"
//             name="description"
//             required
//             rows={4}
//             maxLength={500}
//           />
//         </div>

//         {type === "collection" && (
//           <div className="ad-field">
//             <span className="ad-label">Available sizes</span>
//             <div className="ad-chips">
//               {SIZES.map((s) => (
//                 <button
//                   key={s}
//                   type="button"
//                   aria-pressed={sizes.includes(s)}
//                   className={sizes.includes(s) ? "is-active" : ""}
//                   onClick={() => toggleSize(s)}
//                 >
//                   {s}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         <div className="ad-field">
//           <span className="ad-label">
//             Photos ({photos.length}/{max}){" "}
//             {type === "collection"
//               ? "— front, side, back, detail"
//               : "— main photo"}
//           </span>
//           <div className="ad-photos">
//             {photos.map((p, i) => (
//               <div key={p.preview} className="ad-photo">
//                 <img src={p.preview} alt={`Upload ${i + 1}`} />
//                 <button
//                   type="button"
//                   aria-label={`Remove photo ${i + 1}`}
//                   onClick={() => removePhoto(i)}
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}
//             {photos.length < max && (
//               <label className="ad-photo ad-photo--add">
//                 <span>+</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   multiple={max > 1}
//                   onChange={onFiles}
//                   hidden
//                 />
//               </label>
//             )}
//           </div>
//         </div>

//         <button type="submit" className="ad-btn" disabled={busy}>
//           {busy ? "Uploading…" : "Publish outfit"}
//         </button>
//         <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
//           {msg.text}
//         </p>
//       </form>
//     </div>
//   );
// }

// function OutfitRow({ image, name, meta, tag, onDelete }) {
//   return (
//     <li className="ad-row">
//       <img src={image} alt="" className="ad-thumb" />
//       <div className="ad-row__body">
//         <strong>{name}</strong>
//         <span className="ad-muted">{meta}</span>
//       </div>
//       {tag && <span className="ad-tag">{tag}</span>}
//       <button type="button" className="ad-link" onClick={onDelete}>
//         Delete
//       </button>
//     </li>
//   );
// }

// const metaOf = (o) =>
//   o.type === "collection"
//     ? `Collection · ${formatPrice(o.price)}`
//     : `Bespoke · ${o.category}`;

// async function run(action) {
//   try {
//     await action();
//     await refreshCatalog();
//   } catch (err) {
//     window.alert(errorMessage(err));
//   }
// }

// export function Catalog() {
//   const { outfits: added, hidden } = useCatalog();

//   const existing = BUILT_IN.filter((o) => !hidden.includes(o.id));
//   const removed = BUILT_IN.filter((o) => hidden.includes(o.id));

//   return (
//     <>
//       <div className="ad-card">
//         <h2 className="ad-h">Added by you ({added.length})</h2>
//         {added.length === 0 ? (
//           <p className="ad-muted">
//             Nothing yet. Outfits you add appear here and on the website.
//           </p>
//         ) : (
//           <ul className="ad-list">
//             {added.map((o) => (
//               <OutfitRow
//                 key={o.id}
//                 image={o.images[0]}
//                 name={o.name}
//                 meta={metaOf(o)}
//                 onDelete={() =>
//                   window.confirm(
//                     `Delete "${o.name}"? Its photos will be deleted too.`,
//                   ) && run(() => deleteOutfitRequest(o.id))
//                 }
//               />
//             ))}
//           </ul>
//         )}
//       </div>

//       <div className="ad-card">
//         <h2 className="ad-h">Existing outfits ({existing.length})</h2>
//         <ul className="ad-list">
//           {existing.map((o) => (
//             <OutfitRow
//               key={o.id}
//               image={o.image}
//               name={o.name}
//               meta={metaOf(o)}
//               tag="Original"
//               onDelete={() =>
//                 window.confirm(
//                   `Remove "${o.name}" from the website? You can restore it later.`,
//                 ) && run(() => hideBuiltInRequest(o.id))
//               }
//             />
//           ))}
//           {existing.length === 0 && (
//             <p className="ad-muted">All original outfits are removed.</p>
//           )}
//         </ul>
//       </div>

//       {removed.length > 0 && (
//         <div className="ad-card">
//           <h2 className="ad-h">Removed ({removed.length})</h2>
//           <ul className="ad-list">
//             {removed.map((o) => (
//               <li key={o.id} className="ad-row">
//                 <img src={o.image} alt="" className="ad-thumb" />
//                 <div className="ad-row__body">
//                   <strong>{o.name}</strong>
//                   <span className="ad-muted">{metaOf(o)}</span>
//                 </div>
//                 <button
//                   type="button"
//                   className="ad-link ad-link--ok"
//                   onClick={() => run(() => restoreBuiltInRequest(o.id))}
//                 >
//                   Restore
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import {
//   useStore,
//   KEYS,
//   SEED_ORDERS,
//   updateOrderStatus,
// } from "../data/adminStore.js";
// import { getUsersRequest } from "../api/adminApi.js";
// import { errorMessage } from "../api/axios.js";
// import { formatPrice } from "../data/products.js";

// const STATUSES = [
//   "Pending",
//   "Confirmed",
//   "In progress",
//   "Delivered",
//   "Cancelled",
// ];
// const fmtDate = (iso) =>
//   new Date(iso).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });

// export function Users() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [q, setQ] = useState("");

//   useEffect(() => {
//     getUsersRequest()
//       .then((r) => setUsers(r.data.users))
//       .catch((e) => setError(errorMessage(e)))
//       .finally(() => setLoading(false));
//   }, []);

//   const term = q.trim().toLowerCase();
//   const rows = users.filter(
//     (u) =>
//       !term ||
//       u.name.toLowerCase().includes(term) ||
//       (u.email || "").toLowerCase().includes(term),
//   );

//   return (
//     <div className="ad-card">
//       <h2 className="ad-h">Registered users ({users.length})</h2>

//       <div className="ad-tools">
//         <input
//           type="search"
//           placeholder="Search name or email"
//           aria-label="Search users"
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//         />
//       </div>

//       {error && <p className="ad-msg is-error">{error}</p>}

//       <div className="ad-scroll">
//         <table className="ad-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Joined</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((u) => (
//               <tr key={u.id}>
//                 <td>{u.name}</td>
//                 <td>{u.email}</td>
//                 <td>{u.phone || "-"}</td>
//                 <td>{fmtDate(u.createdAt)}</td>
//               </tr>
//             ))}
//             {!loading && rows.length === 0 && (
//               <tr>
//                 <td colSpan={4} className="ad-muted">
//                   No users match.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export function Orders() {
//   const orders = useStore(KEYS.orders, SEED_ORDERS);
//   const sorted = [...orders].sort(
//     (a, b) => new Date(b.date) - new Date(a.date),
//   );

//   return (
//     <div className="ad-card">
//       <h2 className="ad-h">Orders ({orders.length})</h2>

//       {sorted.length === 0 ? (
//         <p className="ad-muted">No orders yet.</p>
//       ) : (
//         <ul className="ad-list">
//           {sorted.map((o) => (
//             <li key={o.id} className="ad-order">
//               <div className="ad-order__top">
//                 <div>
//                   <strong>{o.id}</strong>
//                   <span className="ad-muted"> · {fmtDate(o.date)}</span>
//                 </div>
//                 <select
//                   aria-label={`Status for ${o.id}`}
//                   value={o.status}
//                   onChange={(e) => updateOrderStatus(o.id, e.target.value)}
//                   className={`ad-status ad-status--${o.status.replace(/\s/g, "").toLowerCase()}`}
//                 >
//                   {STATUSES.map((s) => (
//                     <option key={s}>{s}</option>
//                   ))}
//                 </select>
//               </div>

//               <p className="ad-order__who">
//                 {o.customer} · {o.email}
//                 {o.phone ? ` · ${o.phone}` : ""}
//               </p>
//               {o.address && <p className="ad-muted">{o.address}</p>}

//               <ul className="ad-items">
//                 {o.items.map((it, i) => (
//                   <li key={i}>
//                     <span>
//                       {it.name}{" "}
//                       <span className="ad-muted">
//                         (Size {it.size}) × {it.qty}
//                       </span>
//                     </span>
//                     <span>{formatPrice(it.price * it.qty)}</span>
//                   </li>
//                 ))}
//               </ul>
//               <div className="ad-total">
//                 <span>Total</span>
//                 <strong>{formatPrice(o.total)}</strong>
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import {
//   getUsersRequest,
//   getOrdersRequest,
//   updateOrderStatusRequest,
// } from "../api/adminApi.js";
// import { errorMessage } from "../api/axios.js";
// import { formatPrice } from "../data/products.js";
// import BrandLoader from "./BrandLoader.jsx";

// const STATUSES = [
//   "Pending",
//   "Confirmed",
//   "In progress",
//   "Delivered",
//   "Cancelled",
// ];
// const fmtDate = (iso) =>
//   new Date(iso).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });

// export function Users() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [q, setQ] = useState("");

//   useEffect(() => {
//     getUsersRequest()
//       .then((r) => setUsers(r.data.users))
//       .catch((e) => setError(errorMessage(e)))
//       .finally(() => setLoading(false));
//   }, []);

//   const term = q.trim().toLowerCase();
//   const rows = users.filter(
//     (u) =>
//       !term ||
//       u.name.toLowerCase().includes(term) ||
//       (u.email || "").toLowerCase().includes(term),
//   );

//   return (
//     <div className="ad-card">
//       <h2 className="ad-h">Registered users ({users.length})</h2>

//       <div className="ad-tools">
//         {loading && <BrandLoader layout="block" size="sm" />}
//         <input
//           type="search"
//           placeholder="Search name or email"
//           aria-label="Search users"
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//         />
//       </div>

//       {error && <p className="ad-msg is-error">{error}</p>}

//       <div className="ad-scroll">
//         <table className="ad-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Joined</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((u) => (
//               <tr key={u.id}>
//                 <td>{u.name}</td>
//                 <td>{u.email}</td>
//                 <td>{u.phone || "-"}</td>
//                 <td>{fmtDate(u.createdAt)}</td>
//               </tr>
//             ))}
//             {!loading && rows.length === 0 && (
//               <tr>
//                 <td colSpan={4} className="ad-muted">
//                   No users match.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     getOrdersRequest()
//       .then((r) => setOrders(r.data.orders))
//       .catch((e) => setError(errorMessage(e)))
//       .finally(() => setLoading(false));
//   }, []);

//   const changeStatus = async (id, status) => {
//     const prev = orders;
//     setOrders((cur) => cur.map((o) => (o.id === id ? { ...o, status } : o)));
//     try {
//       await updateOrderStatusRequest(id, status);
//     } catch (e) {
//       setOrders(prev);
//       setError(errorMessage(e));
//     }
//   };

//   return (
//     <div className="ad-card">
//       <h2 className="ad-h">Orders ({orders.length})</h2>

//       {error && <p className="ad-msg is-error">{error}</p>}
//       {loading && <BrandLoader layout="block" size="sm" />}
//       {!loading && orders.length === 0 && (
//         <p className="ad-muted">No orders yet.</p>
//       )}

//       <ul className="ad-list">
//         {orders.map((o) => (
//           <li key={o.id} className="ad-order">
//             <div className="ad-order__top">
//               <div>
//                 <strong>{o.id}</strong>
//                 <span className="ad-muted"> · {fmtDate(o.date)}</span>
//               </div>
//               <select
//                 aria-label={`Status for ${o.id}`}
//                 value={o.status}
//                 onChange={(e) => changeStatus(o.id, e.target.value)}
//                 className={`ad-status ad-status--${o.status.replace(/\s/g, "").toLowerCase()}`}
//               >
//                 {STATUSES.map((s) => (
//                   <option key={s}>{s}</option>
//                 ))}
//               </select>
//             </div>

//             <p className="ad-order__who">
//               {o.customer} · {o.email}
//               {o.phone ? ` · ${o.phone}` : ""}
//             </p>
//             {o.address && <p className="ad-muted">{o.address}</p>}
//             {o.notes && <p className="ad-muted">Notes: {o.notes}</p>}

//             <ul className="ad-items">
//               {o.items.map((it, i) => (
//                 <li key={i}>
//                   <span>
//                     {it.name}{" "}
//                     <span className="ad-muted">
//                       {it.size ? `(Size ${it.size}) ` : ""}× {it.qty}
//                     </span>
//                   </span>
//                   <span>{formatPrice(it.price * it.qty)}</span>
//                 </li>
//               ))}
//             </ul>
//             <div className="ad-total">
//               <span>Total</span>
//               <strong>{formatPrice(o.total)}</strong>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import {
  getUsersRequest,
  getOrdersRequest,
  updateOrderStatusRequest,
} from "../api/adminApi.js";
import { errorMessage } from "../api/axios.js";
import { formatPrice } from "../data/products.js";
import BrandLoader from "./BrandLoader.jsx";

const STATUSES = [
  "Pending",
  "Confirmed",
  "In progress",
  "Delivered",
  "Cancelled",
];

const PAYMENTS = {
  paid: "Paid",
  unpaid: "Awaiting payment",
  expired: "Payment expired",
  failed: "Payment failed",
};

const FILTERS = [
  ["paid", "Paid", (p) => p === "paid"],
  ["unpaid", "Awaiting payment", (p) => p === "unpaid"],
  ["notPaid", "Not paid", (p) => p === "expired" || p === "failed"],
  ["all", "All", () => true],
];

const payCss = `
.ad-pay{display:inline-block;margin-left:8px;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:600;background:#f1ece8;color:#5f5853}
.ad-pay--paid{background:#e6f5e9;color:#1e6423}
.ad-pay--unpaid{background:#fff4e0;color:#805500}
.ad-pay--expired,.ad-pay--failed{background:#fdeaea;color:#a3211a}
`;

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    getUsersRequest()
      .then((r) => setUsers(r.data.users))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  const term = q.trim().toLowerCase();
  const rows = users.filter(
    (u) =>
      !term ||
      u.name.toLowerCase().includes(term) ||
      (u.email || "").toLowerCase().includes(term),
  );

  return (
    <div className="ad-card">
      <h2 className="ad-h">Registered users ({users.length})</h2>

      <div className="ad-tools">
        {loading && <BrandLoader layout="block" size="sm" />}
        <input
          type="search"
          placeholder="Search name or email"
          aria-label="Search users"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {error && <p className="ad-msg is-error">{error}</p>}

      <div className="ad-scroll">
        <table className="ad-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone || "-"}</td>
                <td>{fmtDate(u.createdAt)}</td>
              </tr>
            ))}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={4} className="ad-muted">
                  No users match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("paid");

  useEffect(() => {
    getOrdersRequest()
      .then((r) => setOrders(r.data.orders))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  const changeStatus = async (id, status) => {
    const previous = orders.find((o) => o.id === id)?.status;
    const apply = (value) =>
      setOrders((cur) =>
        cur.map((o) => (o.id === id ? { ...o, status: value } : o)),
      );

    setError("");
    apply(status);
    try {
      await updateOrderStatusRequest(id, status);
    } catch (e) {
      apply(previous);
      setError(errorMessage(e));
    }
  };

  const matches = FILTERS.find(([key]) => key === filter)[2];
  const visible = orders.filter((o) => matches(o.paymentStatus));

  return (
    <div className="ad-card">
      <style>{payCss}</style>
      <h2 className="ad-h">Orders</h2>

      <div className="ad-tools ad-chips">
        {FILTERS.map(([key, label, test]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            className={filter === key ? "is-active" : ""}
            onClick={() => setFilter(key)}
          >
            {label} ({orders.filter((o) => test(o.paymentStatus)).length})
          </button>
        ))}
      </div>

      {error && <p className="ad-msg is-error">{error}</p>}
      {loading && <BrandLoader layout="block" size="sm" />}
      {!loading && visible.length === 0 && (
        <p className="ad-muted">No orders here.</p>
      )}

      <ul className="ad-list">
        {visible.map((o) => (
          <li key={o.id} className="ad-order">
            <div className="ad-order__top">
              <div>
                <strong>{o.id}</strong>
                <span className="ad-muted"> · {fmtDate(o.date)}</span>
                <span className={`ad-pay ad-pay--${o.paymentStatus}`}>
                  {PAYMENTS[o.paymentStatus] ?? o.paymentStatus ?? "Unknown"}
                </span>
              </div>
              <select
                aria-label={`Status for ${o.id}`}
                value={o.status}
                onChange={(e) => changeStatus(o.id, e.target.value)}
                className={`ad-status ad-status--${o.status.replace(/\s/g, "").toLowerCase()}`}
              >
                {STATUSES.map((s) => (
                  <option
                    key={s}
                    disabled={
                      o.paymentStatus !== "paid" &&
                      s !== "Pending" &&
                      s !== "Cancelled"
                    }
                  >
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <p className="ad-order__who">
              {o.customer} · {o.email}
              {o.phone ? ` · ${o.phone}` : ""}
            </p>
            {o.address && <p className="ad-muted">{o.address}</p>}
            {o.notes && <p className="ad-muted">Notes: {o.notes}</p>}

            <ul className="ad-items">
              {o.items.map((it, i) => (
                <li key={i}>
                  <span>
                    {it.name}{" "}
                    <span className="ad-muted">
                      {it.size ? `(Size ${it.size}) ` : ""}× {it.qty}
                    </span>
                  </span>
                  <span>{formatPrice(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="ad-total">
              <span>Total</span>
              <strong>{formatPrice(o.total)}</strong>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}