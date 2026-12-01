import { useEffect, useRef, useState } from "react";
import { useBlog, refreshBlog } from "../data/blogStore.js";
import { createPostRequest, deletePostRequest } from "../api/adminApi.js";
import { errorMessage } from "../api/axios.js";

const CATEGORIES = [
  "Style Guide",
  "Bridal",
  "Bespoke",
  "Care Tips",
  "Behind the Scenes",
  "News",
];
const MAX_BYTES = 10 * 1024 * 1024;

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function AdminBlog() {
  const { added } = useBlog();
  const [photo, setPhoto] = useState(null); // { file, preview }
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: "", error: false });
  const photoRef = useRef(photo);
  photoRef.current = photo;

  useEffect(
    () => () =>
      photoRef.current && URL.revokeObjectURL(photoRef.current.preview),
    [],
  );

  const onFile = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/") || f.size > MAX_BYTES) {
      return setMsg({ text: "Choose an image under 10 MB.", error: true });
    }
    if (photo) URL.revokeObjectURL(photo.preview);
    setPhoto({ file: f, preview: URL.createObjectURL(f) });
    setMsg({ text: "", error: false });
  };

  const clearPhoto = () => {
    if (photo) URL.revokeObjectURL(photo.preview);
    setPhoto(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (!photo)
      return setMsg({ text: "Please add a cover photo.", error: true });

    const fd = new FormData();
    fd.append("title", d.title.trim());
    fd.append("category", d.category);
    fd.append("excerpt", d.excerpt.trim());
    fd.append("body", d.body.trim());
    fd.append("image", photo.file);

    setBusy(true);
    setMsg({ text: "Publishing…", error: false });
    try {
      const { data } = await createPostRequest(fd);
      form.reset();
      clearPhoto();
      setMsg({
        text: `"${data.post.title}" is now live on the blog.`,
        error: false,
      });
      await refreshBlog();
    } catch (err) {
      setMsg({ text: errorMessage(err), error: true });
    }
    setBusy(false);
  };

  const remove = async (post) => {
    if (
      !window.confirm(`Delete "${post.title}"? Its photo will be deleted too.`)
    )
      return;
    try {
      await deletePostRequest(post.id);
      await refreshBlog();
    } catch (err) {
      window.alert(errorMessage(err));
    }
  };

  return (
    <>
      <div className="ad-card">
        <h2 className="ad-h">Write a blog post</h2>

        <form className="ad-form" onSubmit={onSubmit}>
          <div className="ad-field">
            <label htmlFor="b-title">Title</label>
            <input id="b-title" name="title" required maxLength={120} />
          </div>

          <div className="ad-field">
            <label htmlFor="b-cat">Category</label>
            <select id="b-cat" name="category" defaultValue={CATEGORIES[0]}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="ad-field">
            <label htmlFor="b-excerpt">
              Short summary (shown on the blog page)
            </label>
            <textarea
              id="b-excerpt"
              name="excerpt"
              rows={3}
              required
              maxLength={300}
            />
          </div>

          <div className="ad-field">
            <label htmlFor="b-body">Full post</label>
            <textarea
              id="b-body"
              name="body"
              rows={10}
              required
              maxLength={10000}
            />
            <span className="ad-muted">
              Leave a blank line between paragraphs.
            </span>
          </div>

          <div className="ad-field">
            <span className="ad-label">Cover photo</span>
            <div className="ad-photos">
              {photo && (
                <div className="ad-photo">
                  <img src={photo.preview} alt="Cover preview" />
                  <button
                    type="button"
                    aria-label="Remove photo"
                    onClick={clearPhoto}
                  >
                    ×
                  </button>
                </div>
              )}
              {!photo && (
                <label className="ad-photo ad-photo--add">
                  <span>+</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onFile}
                    hidden
                  />
                </label>
              )}
            </div>
          </div>

          <button type="submit" className="ad-btn" disabled={busy}>
            {busy ? "Publishing…" : "Publish post"}
          </button>
          <p className={`ad-msg${msg.error ? " is-error" : ""}`} role="status">
            {msg.text}
          </p>
        </form>
      </div>

      <div className="ad-card">
        <h2 className="ad-h">Posts you added ({added.length})</h2>
        {added.length === 0 ? (
          <p className="ad-muted">
            Nothing yet. The 3 starter posts are part of the site and always
            show on the blog.
          </p>
        ) : (
          <ul className="ad-list">
            {added.map((p) => (
              <li key={p.id} className="ad-row">
                <img src={p.image} alt="" className="ad-thumb" />
                <div className="ad-row__body">
                  <strong>{p.title}</strong>
                  <span className="ad-muted">
                    {p.category} · {fmt(p.date)}
                  </span>
                </div>
                <a href={`#/blog/${p.slug}`} className="ad-link ad-link--ok">
                  View
                </a>
                <button
                  type="button"
                  className="ad-link"
                  onClick={() => remove(p)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
