"use client";

import { Package, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { ButtonLink, DataTable, EmptyState, ErrorNote, FilterBar, GlassCard, LoadingRows, PageHeader, Segmented, StatusBadge, money } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { ShopProduct } from "@/lib/shop";

/** Store → Products: everything sold on art.steppeum.com and shop.steppeum.com. */
export default function StoreProductsPage() {
  const { can } = useHub();
  const router = useRouter();
  const [rows, setRows] = useState<ShopProduct[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [store, setStore] = useState<"all" | "art" | "shop">("all");
  useEffect(() => {
    api<ShopProduct[]>("/admin/store/products").then(setRows, (e) => setError(e.message));
  }, []);
  const shown = useMemo(() => (rows ?? []).filter((p) => store === "all" || p.store === store), [rows, store]);

  return (
    <div>
      <PageHeader
        eyebrow="Store"
        title="Products"
        description="Paintings and prints (art.steppeum.com) and crafts (shop.steppeum.com). Only Active products are on sale."
        actions={
          can("products.edit") ? (
            <ButtonLink href="/admin/store/products/new" variant="primary">
              <Plus className="size-4" /> New product
            </ButtonLink>
          ) : undefined
        }
      />
      {error && <ErrorNote message={error} />}
      <FilterBar>
        <Segmented label="Store" value={store} onChange={setStore} options={[{ value: "all", label: "All" }, { value: "art", label: "Art" }, { value: "shop", label: "Crafts" }]} />
      </FilterBar>
      <GlassCard>
        {rows === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Products"
            rows={shown}
            rowKey={(p) => String(p.id)}
            onRowClick={(p) => router.push(`/admin/store/products/${p.id}`)}
            empty={<EmptyState icon={Package} title="No products yet" description="Add your first painting or craft with “New product”." />}
            columns={[
              {
                key: "photo",
                header: "",
                cell: (p) =>
                  p.imageIds[0] !== undefined ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small staff thumbnail
                    <img src={`/api/admin/store/images/${p.imageIds[0]}`} alt="" className="size-10 rounded-lg object-cover" />
                  ) : (
                    <span className="block size-10 rounded-lg bg-white/5" />
                  ),
              },
              { key: "title", header: "Product", cell: (p) => <><p className="font-medium text-white">{p.title}</p><p className="text-xs text-[var(--hub-text-3)]">{p.store === "art" ? "Art" : "Crafts"}{p.category ? ` · ${p.category}` : ""}</p></> },
              { key: "price", header: "Price", cell: (p) => (p.variants.length > 1 ? `from ${money(Number(p.priceFromUsd))}` : money(Number(p.priceFromUsd))) },
              { key: "stock", header: "Stock", hideOnMobile: true, cell: (p) => (p.madeToOrder ? "Made to order" : p.variants.every((v) => v.stock === null) ? "Not counted" : p.variants.reduce((n, v) => n + (v.stock ?? 0), 0)) },
              { key: "status", header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
            ]}
          />
        )}
      </GlassCard>
    </div>
  );
}
