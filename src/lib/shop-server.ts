import "server-only";
import type { ShippingInfo, ShopOrder, ShopProduct, StoreKey } from "./shop";

/** Server-side catalogue reads. Cached 60 s, so a product edit shows within about a minute. */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

async function get<T>(path: string, revalidate: number | false = 60): Promise<T | null> {
  try {
    const res = await fetch(`${BACKEND}${path}`, revalidate === false ? { cache: "no-store" } : { next: { revalidate }, signal: AbortSignal.timeout(6000) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export const getProducts = async (store: StoreKey) => (await get<ShopProduct[]>(`/api/shop/products?store=${store}`)) ?? [];
export const getProduct = (store: StoreKey, slug: string) => get<ShopProduct>(`/api/shop/products/${store}/${encodeURIComponent(slug)}`);
export const getShipping = () => get<ShippingInfo>("/api/shop/shipping");
export const getOrder = (reference: string, key: string) =>
  get<ShopOrder>(`/api/shop/orders/${encodeURIComponent(reference)}?key=${encodeURIComponent(key)}`, false);
