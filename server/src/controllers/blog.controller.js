import * as blog from "../models/blog.model.js";

export async function listPublic(req, res) {
  res.json({ posts: (await blog.list()).map(blog.toPost) });
}
