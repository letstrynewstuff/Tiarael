import { useEffect, useState } from "react";
import { getStatsRequest } from "../api/adminApi.js";
import { errorMessage } from "../api/axios.js";
import BrandLoader from "./BrandLoader.jsx";

const css = `
.ov{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.ov__card{padding:22px;border-radius:14px;background:#fff;border:1px solid #ece5df}
.ov__num{display:block;font-family:var(--font-serif);font-size:44px;line-height:1.1;color:#1d2150}
.ov__label{color:#7a736e;font-size:15px}
`;

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getStatsRequest()
      .then((r) => setStats(r.data.stats))
      .catch((e) => setError(errorMessage(e)));
  }, []);

  if (error) return <p className="ad-msg is-error">{error}</p>;
  // replace:  if (!stats) return <p className="ad-muted">Loading…</p>;
  if (!stats) return <BrandLoader layout="block" size="md" />;

  const cards = [
    ["Total users", stats.totalUsers],
    ["New users (7 days)", stats.newUsersWeek],
    ["Collection outfits added", stats.collectionOutfits],
    ["Bespoke outfits added", stats.bespokeOutfits],
  ];

  return (
    <div className="ov">
      <style>{css}</style>
      {cards.map(([label, n]) => (
        <div key={label} className="ov__card">
          <span className="ov__num">{n}</span>
          <span className="ov__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
