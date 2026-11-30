"use client";

import { ExternalLink, Package } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState, ErrorNote, GlassCard, PageHeader, Skeleton } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { CatalogStatus, Product } from "@/types/hub";

export default function ProductsPage() {
  const [data, setData] = useState<{ catalog: CatalogStatus; products: Product[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api<{ catalog: CatalogStatus; products: Product[] }>("/admin/products").then(setData, (e) => setError(e.message));
  }, []);

  return (
    <div>
      <PageHeader eyebrow="Shop" title="Products" description="The tours STEPPEUM sells, exactly as the website shows them. Tour content is edited in the website's code, so this view is read-only." />
      {error && <ErrorNote message={error} />}
      {data && !data.catalog.available && <ErrorNote message={`The website catalog couldn't be read (${data.catalog.source}).`} />}
      {data === null ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-72 rounded-[var(--hub-radius)]" />)}</div>
      ) : data.products.length === 0 ? (
        <GlassCard><EmptyState icon={Package} title="No products found" /></GlassCard>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.products.map((p) => (
            <GlassCard as="li" key={p.slug} className="overflow-hidden">
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element -- site image, shown small in the staff area
                <img src={p.image} alt="" className="h-40 w-full object-cover opacity-90" loading="lazy" />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-medium text-white">{p.title}</h2>
                  {p.url && <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} on the website`} className="text-[var(--hub-text-3)] hover:text-white"><ExternalLink className="size-4" /></a>}
                </div>
                <p className="mt-1 text-xs text-[var(--hub-text-3)]">{[p.region, p.durationDays && `${p.durationDays} days`, p.type].filter(Boolean).join(" · ")}</p>
                <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[["From", p.priceFrom ?? "—"], ["Days", p.durationDays ? String(p.durationDays) : "—"], ["Requests", String(p.bookings)]].map(([k, v]) => (
                    <div key={k} className="rounded-lg border border-[var(--hub-border)] bg-white/[0.02] py-2">
                      <dd className="text-sm font-semibold text-white tabular-nums">{v}</dd>
                      <dt className="text-[0.65rem] text-[var(--hub-text-3)]">{k}</dt>
                    </div>
                  ))}
                </dl>
                {p.seasons.length > 0 && <p className="mt-3 text-xs text-[var(--hub-text-3)]">Seasons: {p.seasons.join(", ")}</p>}
              </div>
            </GlassCard>
          ))}
        </ul>
      )}
    </div>
  );
}
