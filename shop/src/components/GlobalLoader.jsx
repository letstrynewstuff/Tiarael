import BrandLoader from "./BrandLoader.jsx";
import { useGlobalLoading } from "../data/loadingStore.js";

export default function GlobalLoader() {
  const visible = useGlobalLoading();
  return visible ? <BrandLoader layout="overlay" size="md" /> : null;
}
