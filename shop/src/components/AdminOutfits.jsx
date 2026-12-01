
// import { useState } from "react";
// import axiosClient, { errorMessage } from "../api/axios.js";

// import { BUILT_IN, useCatalog, refreshCatalog } from "../data/catalogStore.js";

// import { CATEGORIES } from "../data/bespoke.js";
// import { formatPrice } from "../data/products.js";

// const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// const BESPOKE_CATS = CATEGORIES.filter((c) => c !== "All");

// export function AddOutfit({ onSaved }) {
//   const [type, setType] = useState("collection");
//   const [images, setImages] = useState([]);
//   const [sizes, setSizes] = useState(["S", "M", "L"]);
//   const [busy, setBusy] = useState(false);
//   const [msg, setMsg] = useState({ text: "", error: false });

//   const max = type === "collection" ? 4 : 1;

//   const switchType = (newType) => {
//     setType(newType);
//     setImages((current) => current.slice(0, newType === "collection" ? 4 : 1));
//     setMsg({ text: "", error: false });
//   };

//   const onFiles = (e) => {
//     const selectedFiles = Array.from(e.target.files || []);
//     e.target.value = "";

//     const availableSlots = max - images.length;
//     const selected = selectedFiles.slice(0, availableSlots);

//     if (!selected.length) return;

//     const invalidFile = selected.find(
//       (file) => !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024,
//     );

//     if (invalidFile) {
//       setMsg({
//         text: "Only image files under 10 MB are allowed.",
//         error: true,
//       });
//       return;
//     }

//     setImages((current) => [...current, ...selected].slice(0, max));

//     setMsg({ text: "", error: false });
//   };

//   const removeSelectedImage = (index) => {
//     setImages((current) => current.filter((_, i) => i !== index));
//   };

//   const toggleSize = (size) => {
//     setSizes((current) =>
//       current.includes(size)
//         ? current.filter((item) => item !== size)
//         : [...current, size],
//     );
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();

//     if (busy) return;

//     const form = e.currentTarget;
//     const formData = new FormData(form);

//     if (!images.length) {
//       setMsg({
//         text: "Please add at least one photo.",
//         error: true,
//       });
//       return;
//     }

//     if (type === "collection" && !sizes.length) {
//       setMsg({
//         text: "Choose at least one size.",
//         error: true,
//       });
//       return;
//     }

//     const name = String(formData.get("name") || "").trim();
//     const description = String(formData.get("description") || "").trim();

//     if (!name || !description) {
//       setMsg({
//         text: "Please complete all required fields.",
//         error: true,
//       });
//       return;
//     }

//     const payload = new FormData();

//     payload.append("type", type);
//     payload.append("name", name);
//     payload.append("description", description);

//     if (type === "collection") {
//       payload.append("price", formData.get("price"));
//       payload.append("sizes", JSON.stringify(sizes));
//     } else {
//       payload.append("category", formData.get("category"));
//     }

//     images.forEach((file) => {
//       payload.append("images", file);
//     });

//     setBusy(true);
//     setMsg({
//       text: "Uploading photos and publishing outfit...",
//       error: false,
//     });

//     try {
//       const { data } = await axiosClient.post("/admin/outfits", payload);

//       await refreshCatalog();

//       form.reset();
//       setImages([]);
//       setSizes(["S", "M", "L"]);

//       setMsg({
//         text: `"${data.outfit.name}" was successfully published.`,
//         error: false,
//       });

//       onSaved?.();
//     } catch (error) {
//       setMsg({
//         text: errorMessage(error, "Could not publish outfit."),
//         error: true,
//       });
//     } finally {
//       setBusy(false);
//     }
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
//           ].map(([value, label]) => (
//             <button
//               key={value}
//               type="button"
//               role="radio"
//               aria-checked={type === value}
//               className={type === value ? "is-active" : ""}
//               onClick={() => switchType(value)}
//               disabled={busy}
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         <div className="ad-field">
//           <label htmlFor="o-name">Outfit name</label>
//           <input
//             id="o-name"
//             name="name"
//             required
//             maxLength={60}
//             disabled={busy}
//           />
//         </div>

//         {type === "collection" ? (
//           <div className="ad-field">
//             <label htmlFor="o-price">Price (USD)</label>
//             <input
//               id="o-price"
//               name="price"
//               type="number"
//               min="1"
//               max="10000000"
//               step="1"
//               required
//               disabled={busy}
//             />
//           </div>
//         ) : (
//           <div className="ad-field">
//             <label htmlFor="o-cat">Category</label>
//             <select
//               id="o-cat"
//               name="category"
//               defaultValue={BESPOKE_CATS[0]}
//               disabled={busy}
//             >
//               {BESPOKE_CATS.map((category) => (
//                 <option key={category} value={category}>
//                   {category}
//                 </option>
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
//             disabled={busy}
//           />
//         </div>

//         {type === "collection" && (
//           <div className="ad-field">
//             <span className="ad-label">Available sizes</span>

//             <div className="ad-chips">
//               {SIZES.map((size) => (
//                 <button
//                   key={size}
//                   type="button"
//                   aria-pressed={sizes.includes(size)}
//                   className={sizes.includes(size) ? "is-active" : ""}
//                   onClick={() => toggleSize(size)}
//                   disabled={busy}
//                 >
//                   {size}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         <div className="ad-field">
//           <span className="ad-label">
//             Photos ({images.length}/{max}){" "}
//             {type === "collection"
//               ? "— front, side, back, detail"
//               : "— main photo"}
//           </span>

//           <div className="ad-photos">
//             {images.map((file, index) => (
//               <div
//                 key={`${file.name}-${file.size}-${index}`}
//                 className="ad-photo"
//               >
//                 <img
//                   src={URL.createObjectURL(file)}
//                   alt={`Selected upload ${index + 1}`}
//                 />

//                 <button
//                   type="button"
//                   aria-label={`Remove photo ${index + 1}`}
//                   disabled={busy}
//                   onClick={() => removeSelectedImage(index)}
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}

//             {images.length < max && (
//               <label className="ad-photo ad-photo--add">
//                 <span>{busy ? "…" : "+"}</span>

//                 <input
//                   type="file"
//                   accept="image/*"
//                   multiple={max > 1}
//                   onChange={onFiles}
//                   hidden
//                   disabled={busy}
//                 />
//               </label>
//             )}
//           </div>
//         </div>

//         <button type="submit" className="ad-btn" disabled={busy}>
//           {busy ? "Publishing..." : "Publish outfit"}
//         </button>

//         <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
//           {msg.text}
//         </p>
//       </form>
//     </div>
//   );
// }

// function OutfitRow({ image, name, meta, tag, onDelete, disabled }) {
//   return (
//     <li className="ad-row">
//       <img src={image} alt={name} className="ad-thumb" />

//       <div className="ad-row__body">
//         <strong>{name}</strong>
//         <span className="ad-muted">{meta}</span>
//       </div>

//       {tag && <span className="ad-tag">{tag}</span>}

//       {onDelete && (
//         <button
//           type="button"
//           className="ad-link"
//           onClick={onDelete}
//           disabled={disabled}
//         >
//           {disabled ? "Please wait..." : "Delete"}
//         </button>
//       )}
//     </li>
//   );
// }

// const metaOf = (outfit) =>
//   outfit.type === "collection"
//     ? `Collection · ${formatPrice(outfit.price)}`
//     : `Bespoke · ${outfit.category}`;

// export function Catalog() {
//   const { outfits, hidden, loaded } = useCatalog();

//   const [busyId, setBusyId] = useState(null);
//   const [msg, setMsg] = useState({
//     text: "",
//     error: false,
//   });

//   const existing = BUILT_IN.filter((outfit) => !hidden.includes(outfit.id));

//   const removed = BUILT_IN.filter((outfit) => hidden.includes(outfit.id));

//   const deleteOutfit = async (id, name) => {
//     if (!window.confirm(`Delete "${name}" permanently?`)) return;

//     setBusyId(id);
//     setMsg({ text: "", error: false });

//     try {
//       await axiosClient.delete(`/admin/outfits/${id}`);

//       await refreshCatalog();

//       setMsg({
//         text: `"${name}" was deleted successfully.`,
//         error: false,
//       });
//     } catch (error) {
//       setMsg({
//         text: errorMessage(error, "Could not delete outfit."),
//         error: true,
//       });
//     } finally {
//       setBusyId(null);
//     }
//   };

//   const hideOutfit = async (id, name) => {
//     setBusyId(id);
//     setMsg({ text: "", error: false });

//     try {
//       await axiosClient.put(`/admin/hidden/${id}`);

//       await refreshCatalog();

//       setMsg({
//         text: `"${name}" was removed from the website.`,
//         error: false,
//       });
//     } catch (error) {
//       setMsg({
//         text: errorMessage(error, "Could not hide outfit."),
//         error: true,
//       });
//     } finally {
//       setBusyId(null);
//     }
//   };

//   const restoreOutfit = async (id, name) => {
//     setBusyId(id);
//     setMsg({ text: "", error: false });

//     try {
//       await axiosClient.delete(`/admin/hidden/${id}`);

//       await refreshCatalog();

//       setMsg({
//         text: `"${name}" was restored.`,
//         error: false,
//       });
//     } catch (error) {
//       setMsg({
//         text: errorMessage(error, "Could not restore outfit."),
//         error: true,
//       });
//     } finally {
//       setBusyId(null);
//     }
//   };

//   return (
//     <>
//       <div className="ad-card">
//         <h2 className="ad-h">Added by you ({outfits.length})</h2>

//         {msg.text && (
//           <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
//             {msg.text}
//           </p>
//         )}

//         {!loaded ? (
//           <p className="ad-muted">Loading outfits...</p>
//         ) : outfits.length === 0 ? (
//           <p className="ad-muted">
//             Nothing yet. Published outfits will appear here and on the website.
//           </p>
//         ) : (
//           <ul className="ad-list">
//             {outfits.map((outfit) => (
//               <OutfitRow
//                 key={outfit.id}
//                 image={outfit.images?.[0]}
//                 name={outfit.name}
//                 meta={metaOf(outfit)}
//                 disabled={busyId === outfit.id}
//                 onDelete={() => deleteOutfit(outfit.id, outfit.name)}
//               />
//             ))}
//           </ul>
//         )}
//       </div>

//       <div className="ad-card">
//         <h2 className="ad-h">Existing outfits ({existing.length})</h2>

//         <ul className="ad-list">
//           {existing.map((outfit) => (
//             <OutfitRow
//               key={outfit.id}
//               image={outfit.image}
//               name={outfit.name}
//               meta={metaOf(outfit)}
//               tag="Original"
//               disabled={busyId === outfit.id}
//               onDelete={() => hideOutfit(outfit.id, outfit.name)}
//             />
//           ))}
//         </ul>

//         {existing.length === 0 && (
//           <p className="ad-muted">All original outfits are removed.</p>
//         )}
//       </div>

//       {removed.length > 0 && (
//         <div className="ad-card">
//           <h2 className="ad-h">Removed ({removed.length})</h2>

//           <ul className="ad-list">
//             {removed.map((outfit) => (
//               <li key={outfit.id} className="ad-row">
//                 <img
//                   src={outfit.image}
//                   alt={outfit.name}
//                   className="ad-thumb"
//                 />

//                 <div className="ad-row__body">
//                   <strong>{outfit.name}</strong>
//                   <span className="ad-muted">{metaOf(outfit)}</span>
//                 </div>

//                 <button
//                   type="button"
//                   className="ad-link ad-link--ok"
//                   disabled={busyId === outfit.id}
//                   onClick={() => restoreOutfit(outfit.id, outfit.name)}
//                 >
//                   {busyId === outfit.id ? "Please wait..." : "Restore"}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </>
//   );
// }



import { useState } from "react";
import axiosClient, { errorMessage } from "../api/axios.js";
import BrandLoader from "./BrandLoader.jsx";

import { BUILT_IN, useCatalog, refreshCatalog } from "../data/catalogStore.js";

import { CATEGORIES } from "../data/bespoke.js";
import { formatPrice } from "../data/products.js";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const BESPOKE_CATS = CATEGORIES.filter((c) => c !== "All");

export function AddOutfit({ onSaved }) {
  const [type, setType] = useState("collection");
  const [images, setImages] = useState([]);
  const [sizes, setSizes] = useState(["S", "M", "L"]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: "", error: false });

  const max = type === "collection" ? 4 : 1;

  const switchType = (newType) => {
    setType(newType);
    setImages((current) => current.slice(0, newType === "collection" ? 4 : 1));
    setMsg({ text: "", error: false });
  };

  const onFiles = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    e.target.value = "";

    const availableSlots = max - images.length;
    const selected = selectedFiles.slice(0, availableSlots);

    if (!selected.length) return;

    const invalidFile = selected.find(
      (file) => !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024,
    );

    if (invalidFile) {
      setMsg({
        text: "Only image files under 10 MB are allowed.",
        error: true,
      });
      return;
    }

    setImages((current) => [...current, ...selected].slice(0, max));
    setMsg({ text: "", error: false });
  };

  const removeSelectedImage = (index) => {
    setImages((current) => current.filter((_, i) => i !== index));
  };

  const toggleSize = (size) => {
    setSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : [...current, size],
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (busy) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    if (!images.length) {
      setMsg({
        text: "Please add at least one photo.",
        error: true,
      });
      return;
    }

    if (type === "collection" && !sizes.length) {
      setMsg({
        text: "Choose at least one size.",
        error: true,
      });
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const description = String(formData.get("description") || "").trim();

    if (!name || !description) {
      setMsg({
        text: "Please complete all required fields.",
        error: true,
      });
      return;
    }

    const payload = new FormData();

    payload.append("type", type);
    payload.append("name", name);
    payload.append("description", description);

    if (type === "collection") {
      payload.append("price", formData.get("price"));
      payload.append("sizes", JSON.stringify(sizes));
    } else {
      payload.append("category", formData.get("category"));
    }

    images.forEach((file) => {
      payload.append("images", file);
    });

    setBusy(true);
    setMsg({
      text: "Uploading photos and publishing outfit...",
      error: false,
    });

    try {
      const { data } = await axiosClient.post("/admin/outfits", payload);

      await refreshCatalog();

      form.reset();
      setImages([]);
      setSizes(["S", "M", "L"]);

      setMsg({
        text: `"${data.outfit.name}" was successfully published.`,
        error: false,
      });

      onSaved?.();
    } catch (error) {
      setMsg({
        text: errorMessage(error, "Could not publish outfit."),
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ad-card">
      <h2 className="ad-h">Add an outfit</h2>

      <form className="ad-form" onSubmit={onSubmit}>
        <div
          className="ad-seg"
          role="radiogroup"
          aria-label="Where should it appear?"
        >
          {[
            ["collection", "Collection (with price)"],
            ["bespoke", "Bespoke"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={type === value}
              className={type === value ? "is-active" : ""}
              onClick={() => switchType(value)}
              disabled={busy}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="ad-field">
          <label htmlFor="o-name">Outfit name</label>
          <input
            id="o-name"
            name="name"
            required
            maxLength={60}
            disabled={busy}
          />
        </div>

        {type === "collection" ? (
          <div className="ad-field">
            <label htmlFor="o-price">Price (USD)</label>
            <input
              id="o-price"
              name="price"
              type="number"
              min="1"
              max="10000000"
              step="1"
              required
              disabled={busy}
            />
          </div>
        ) : (
          <div className="ad-field">
            <label htmlFor="o-cat">Category</label>
            <select
              id="o-cat"
              name="category"
              defaultValue={BESPOKE_CATS[0]}
              disabled={busy}
            >
              {BESPOKE_CATS.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="ad-field">
          <label htmlFor="o-desc">Description</label>
          <textarea
            id="o-desc"
            name="description"
            required
            rows={4}
            maxLength={500}
            disabled={busy}
          />
        </div>

        {type === "collection" && (
          <div className="ad-field">
            <span className="ad-label">Available sizes</span>

            <div className="ad-chips">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={sizes.includes(size)}
                  className={sizes.includes(size) ? "is-active" : ""}
                  onClick={() => toggleSize(size)}
                  disabled={busy}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="ad-field">
          <span className="ad-label">
            Photos ({images.length}/{max}){" "}
            {type === "collection"
              ? "— front, side, back, detail"
              : "— main photo"}
          </span>

          <div className="ad-photos">
            {images.map((file, index) => (
              <div
                key={`${file.name}-${file.size}-${index}`}
                className="ad-photo"
              >
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Selected upload ${index + 1}`}
                />

                <button
                  type="button"
                  aria-label={`Remove photo ${index + 1}`}
                  disabled={busy}
                  onClick={() => removeSelectedImage(index)}
                >
                  ×
                </button>
              </div>
            ))}

            {images.length < max && (
              <label className="ad-photo ad-photo--add">
                <span>{busy ? "…" : "+"}</span>

                <input
                  type="file"
                  accept="image/*"
                  multiple={max > 1}
                  onChange={onFiles}
                  hidden
                  disabled={busy}
                />
              </label>
            )}
          </div>
        </div>

        <button type="submit" className="ad-btn" disabled={busy}>
          {busy ? "Publishing..." : "Publish outfit"}
        </button>

        <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
          {msg.text}
        </p>
      </form>
    </div>
  );
}

function OutfitRow({ image, name, meta, tag, onDelete, disabled }) {
  return (
    <li className="ad-row">
      <img src={image} alt={name} className="ad-thumb" />

      <div className="ad-row__body">
        <strong>{name}</strong>
        <span className="ad-muted">{meta}</span>
      </div>

      {tag && <span className="ad-tag">{tag}</span>}

      {onDelete && (
        <button
          type="button"
          className="ad-link"
          onClick={onDelete}
          disabled={disabled}
        >
          {disabled ? "Please wait..." : "Delete"}
        </button>
      )}
    </li>
  );
}

const metaOf = (outfit) =>
  outfit.type === "collection"
    ? `Collection · ${formatPrice(outfit.price)}`
    : `Bespoke · ${outfit.category}`;

export function Catalog() {
  const { outfits, hidden, loaded } = useCatalog();

  const [busyId, setBusyId] = useState(null);
  const [msg, setMsg] = useState({
    text: "",
    error: false,
  });

  const existing = BUILT_IN.filter((outfit) => !hidden.includes(outfit.id));

  const removed = BUILT_IN.filter((outfit) => hidden.includes(outfit.id));

  const deleteOutfit = async (id, name) => {
    if (!window.confirm(`Delete "${name}" permanently?`)) return;

    setBusyId(id);
    setMsg({ text: "", error: false });

    try {
      await axiosClient.delete(`/admin/outfits/${id}`);
      await refreshCatalog();

      setMsg({
        text: `"${name}" was deleted successfully.`,
        error: false,
      });
    } catch (error) {
      setMsg({
        text: errorMessage(error, "Could not delete outfit."),
        error: true,
      });
    } finally {
      setBusyId(null);
    }
  };

  const hideOutfit = async (id, name) => {
    setBusyId(id);
    setMsg({ text: "", error: false });

    try {
      await axiosClient.put(`/admin/hidden/${id}`);
      await refreshCatalog();

      setMsg({
        text: `"${name}" was removed from the website.`,
        error: false,
      });
    } catch (error) {
      setMsg({
        text: errorMessage(error, "Could not hide outfit."),
        error: true,
      });
    } finally {
      setBusyId(null);
    }
  };

  const restoreOutfit = async (id, name) => {
    setBusyId(id);
    setMsg({ text: "", error: false });

    try {
      await axiosClient.delete(`/admin/hidden/${id}`);
      await refreshCatalog();

      setMsg({
        text: `"${name}" was restored.`,
        error: false,
      });
    } catch (error) {
      setMsg({
        text: errorMessage(error, "Could not restore outfit."),
        error: true,
      });
    } finally {
      setBusyId(null);
    }
  };

  if (!loaded) {
    return <BrandLoader layout="block" size="md" />;
  }

  return (
    <>
      <div className="ad-card">
        <h2 className="ad-h">Added by you ({outfits.length})</h2>

        {msg.text && (
          <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
            {msg.text}
          </p>
        )}

        {outfits.length === 0 ? (
          <p className="ad-muted">
            Nothing yet. Published outfits will appear here and on the website.
          </p>
        ) : (
          <ul className="ad-list">
            {outfits.map((outfit) => (
              <OutfitRow
                key={outfit.id}
                image={outfit.images?.[0]}
                name={outfit.name}
                meta={metaOf(outfit)}
                disabled={busyId === outfit.id}
                onDelete={() => deleteOutfit(outfit.id, outfit.name)}
              />
            ))}
          </ul>
        )}
      </div>

      <div className="ad-card">
        <h2 className="ad-h">Existing outfits ({existing.length})</h2>

        <ul className="ad-list">
          {existing.map((outfit) => (
            <OutfitRow
              key={outfit.id}
              image={outfit.image}
              name={outfit.name}
              meta={metaOf(outfit)}
              tag="Original"
              disabled={busyId === outfit.id}
              onDelete={() => hideOutfit(outfit.id, outfit.name)}
            />
          ))}
        </ul>

        {existing.length === 0 && (
          <p className="ad-muted">All original outfits are removed.</p>
        )}
      </div>

      {removed.length > 0 && (
        <div className="ad-card">
          <h2 className="ad-h">Removed ({removed.length})</h2>

          <ul className="ad-list">
            {removed.map((outfit) => (
              <li key={outfit.id} className="ad-row">
                <img
                  src={outfit.image}
                  alt={outfit.name}
                  className="ad-thumb"
                />

                <div className="ad-row__body">
                  <strong>{outfit.name}</strong>
                  <span className="ad-muted">{metaOf(outfit)}</span>
                </div>

                <button
                  type="button"
                  className="ad-link ad-link--ok"
                  disabled={busyId === outfit.id}
                  onClick={() => restoreOutfit(outfit.id, outfit.name)}
                >
                  {busyId === outfit.id ? "Please wait..." : "Restore"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
