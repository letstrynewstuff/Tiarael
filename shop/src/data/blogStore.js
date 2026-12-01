import { useMemo, useSyncExternalStore } from "react";
import { BUILT_IN_POSTS } from "./blogPosts.js";
import { getPostsRequest } from "../api/blogApi.js";

let state = { posts: [], loaded: false };
const listeners = new Set();

const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export async function refreshBlog() {
  try {
    const { data } = await getPostsRequest();
    setState({
      posts: Array.isArray(data.posts) ? data.posts : [],
      loaded: true,
    });
  } catch {
    setState({ loaded: true }); // built-in posts still show
  }
}
refreshBlog();

/** Admin-added posts + the 3 built-in ones, newest first. */
export function useBlog() {
  const s = useSyncExternalStore(subscribe, () => state);
  return useMemo(
    () => ({
      posts: [...s.posts, ...BUILT_IN_POSTS].sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      ),
      added: s.posts,
      loaded: s.loaded,
    }),
    [s],
  );
}
