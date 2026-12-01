import { useEffect, useState } from "react";

// Tiny hash router (no extra dependency): "#/shop" -> "/shop", empty -> "/".
// Swap for react-router-dom later if you want nested routes or clean URLs.
function read() {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/") ? h : "/";
}

export default function useRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
