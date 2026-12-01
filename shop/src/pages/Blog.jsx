import { useEffect } from "react";
import { useBlog, refreshBlog } from "../data/blogStore.js";
import BrandLoader from "../components/BrandLoader.jsx";

const css = `
.bl{max-width:1200px;margin:0 auto;padding:0 0 96px}
.bl__crumbs{margin:0;padding:28px 20px 6px;text-align:center;font-size:14px;letter-spacing:.06em;
  text-transform:uppercase;color:#8a837d}
.bl__crumbs a{color:inherit}
.bl__crumbs span{margin:0 8px}
.bl__title{margin:0 0 28px;text-align:center;font-size:clamp(26px,6vw,36px);font-weight:600;
  letter-spacing:.02em;text-transform:uppercase;color:var(--ink)}
.bl__grid{display:grid;gap:0}
.bp{display:block;border-bottom:1px solid rgba(0,0,0,.06)}
.bp__media{display:block;width:100%;aspect-ratio:4/3;overflow:hidden;background:#eee}
.bp__media img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;transition:transform .5s ease}
.bp:hover .bp__media img{transform:scale(1.03)}
.bp__body{padding:28px 20px 40px}
.bp__date{display:inline-block;padding:10px 16px;border:1px solid #e4dfdb;font-size:15px;letter-spacing:.04em;
  text-transform:uppercase;color:#7a736e}
.bp__name{margin:22px 0 16px;font-size:clamp(26px,7vw,34px);font-weight:500;line-height:1.25;color:var(--ink)}
.bp__name a{color:inherit}
.bp__excerpt{margin:0 0 28px;font-size:17px;line-height:1.7;color:#7a736e}
.bp__cat{margin:0 0 22px;font-size:15px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ink)}
.bp__more{display:inline-flex;align-items:center;gap:10px;font-size:16px;font-weight:700;
  letter-spacing:.04em;text-transform:uppercase;color:var(--ink)}
.bl__empty{padding:48px 20px;text-align:center;color:#6f6a66;font-size:18px}

.bd{max-width:820px;margin:0 auto;padding:32px 20px 96px}
.bd__back{display:inline-block;margin-bottom:24px;font-size:15px;color:#7a736e;text-decoration:underline}
.bd__img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:50% 20%;border-radius:12px;background:#eee}
.bd__name{margin:28px 0 12px;font-family:var(--font-serif);font-weight:400;font-size:clamp(32px,8vw,48px);
  line-height:1.15;color:#1d2150}
.bd__cat{margin:0 0 28px;font-size:15px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.bd__text p{margin:0 0 20px;font-size:18px;line-height:1.8;color:#4d4844}
.bd__cta{display:inline-block;margin-top:12px}

@media (min-width:760px){
  .bl__grid{grid-template-columns:repeat(2,1fr);gap:40px 28px;padding:0 24px}
  .bp{border:1px solid rgba(0,0,0,.06);border-radius:12px;overflow:hidden}
}
@media (min-width:1100px){.bl__grid{grid-template-columns:repeat(3,1fr)}}
@media (prefers-reduced-motion:reduce){.bp__media img{transition:none}}
`;

const fmtDate = (iso) =>
  new Date(iso)
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();

function Crumbs({ current }) {
  return (
    <p className="bl__crumbs">
      <a href="#/">Home</a>
      <span aria-hidden="true">›</span>
      {current ? <a href="#/blog">Blog</a> : "Blog"}
    </p>
  );
}

function PostCard({ post }) {
  const href = `#/blog/${post.slug}`;
  return (
    <article className="bp">
      <a href={href} className="bp__media" aria-label={post.title}>
        <img src={post.image} alt="" loading="lazy" decoding="async" />
      </a>
      <div className="bp__body">
        <span className="bp__date">{fmtDate(post.date)}</span>
        <h2 className="bp__name">
          <a href={href}>{post.title}</a>
        </h2>
        <p className="bp__excerpt">{post.excerpt}</p>
        <p className="bp__cat">{post.category}</p>
        <a href={href} className="bp__more">
          Read more <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

function PostPage({ post }) {
  const paragraphs = post.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <article className="bd">
      <a href="#/blog" className="bd__back">
        ← Back to blog
      </a>
      <img className="bd__img" src={post.image} alt={post.title} />
      <h1 className="bd__name">{post.title}</h1>
      <p className="bd__cat">
        {post.category} · {fmtDate(post.date)}
      </p>
      <div className="bd__text">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <a href="#/shop" className="btn btn--pink bd__cta">
        Browse the collection
      </a>
    </article>
  );
}

export default function Blog({ slug }) {
  const { posts, loaded } = useBlog();

  // Pick up posts the admin published since this visitor first loaded the site.
  useEffect(() => {
    refreshBlog();
  }, []);

  if (slug) {
    const post = posts.find((p) => p.slug === slug);
    if (!post) {
      return (
        <section className="bl">
          <style>{css}</style>
          <Crumbs current />
          <p className="bl__empty">
            {loaded ? "We could not find that post." : "Loading…"}
            <br />
            <a href="#/blog" style={{ textDecoration: "underline" }}>
              Back to blog
            </a>
          </p>
        </section>
      );
    }
    return (
      <>
        <style>{css}</style>
        <PostPage post={post} />
      </>
    );
  }

  return (
    <section className="bl">
      <style>{css}</style>
      <Crumbs />
      <h1 className="bl__title">Blog</h1>
      {!loaded && (
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <BrandLoader layout="inline" size="sm" />
        </div>
      )}
      <div className="bl__grid">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
      {posts.length === 0 && <p className="bl__empty">No posts yet.</p>}
    </section>
  );
}
