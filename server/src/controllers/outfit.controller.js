import * as outfits from "../models/outfit.model.js";

export async function listPublic(req, res) {
  const [rows, hidden] = await Promise.all([
    outfits.list(),
    outfits.listHidden(),
  ]);
  res.json({ outfits: rows.map(outfits.toOutfit), hidden });
}
