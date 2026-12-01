"use client";

import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, ImagePlus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Button, ErrorNote, Field, GlassCard, Input, LoadingRows, PageHeader, Section, Select, Textarea, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import type { ShopProduct } from "@/lib/shop";

interface VariantDraft {
  id?: number;
  label: string;
  priceUsd: string;
  stock: string; // "" = not counted / made to order
}

interface Draft {
  store: "art" | "shop";
  title: string;
  slug: string;
  category: string;
  description: string;
  madeToOrder: boolean;
  leadTime: string;
  status: "draft" | "active" | "archived";
  variants: VariantDraft[];
}

const EMPTY: Draft = {
  store: "art", title: "", slug: "", category: "", description: "", madeToOrder: true, leadTime: "", status: "draft",
  variants: [{ label: "", priceUsd: "", stock: "" }],
};

function toDraft(p: ShopProduct): Draft {
  return {
    store: p.store, title: p.title, slug: p.slug, category: p.category ?? "", description: p.description ?? "",
    madeToOrder: p.madeToOrder, leadTime: p.leadTime ?? "", status: p.status,
    variants: p.variants.map((v) => ({ id: v.id, label: v.label, priceUsd: String(Number(v.priceUsd)), stock: v.stock === null || v.stock === undefined ? "" : String(v.stock) })),
  };
}

/** Shrinks a photo in the browser (longest side 2000 px, JPEG) so uploads stay well under the 3 MB limit. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Couldn't read the photo."))), "image/jpeg", 0.86));
}

export default function ProductEditorPage() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new";
  const router = useRouter();
  const toast = useToast();
  const { can } = useHub();
  const editable = can("products.edit");
  const [product, setProduct] = useState<ShopProduct | null>(null);
  const [draft, setDraft] = useState<Draft | null>(isNew ? EMPTY : null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isNew) return;
    api<ShopProduct>(`/admin/store/products/${id}`).then((p) => {
      setProduct(p);
      setDraft(toDraft(p));
    }, (e) => setError(e.message));
  }, [id, isNew]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => d && { ...d, [key]: value });
  const setVariant = (i: number, patch: Partial<VariantDraft>) =>
    setDraft((d) => d && { ...d, variants: d.variants.map((v, n) => (n === i ? { ...v, ...patch } : v)) });

  async function save() {
    if (!draft) return;
    setBusy(true);
    try {
      const body = {
        store: draft.store, title: draft.title, slug: draft.slug || null, category: draft.category || null,
        description: draft.description || null, madeToOrder: draft.madeToOrder, leadTime: draft.leadTime || null, status: draft.status,
        variants: draft.variants.map((v) => ({ id: v.id, label: v.label, priceUsd: v.priceUsd, stock: v.stock === "" ? null : Number(v.stock) })),
      };
      const saved = isNew
        ? await api<ShopProduct>("/admin/store/products", { method: "POST", body })
        : await api<ShopProduct>(`/admin/store/products/${id}`, { method: "PUT", body });
      toast(isNew ? "Product created. Now add photos." : "Saved");
      if (isNew) router.replace(`/admin/store/products/${saved.id}`);
      else {
        setProduct(saved);
        setDraft(toDraft(saved));
      }
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "Couldn't save.", "critical");
    } finally {
      setBusy(false);
    }
  }

  async function upload(files: FileList | null) {
    if (!files || !product) return;
    setBusy(true);
    try {
      let latest = product;
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", await shrink(file), file.name.replace(/\.\w+$/, "") + ".jpg");
        const res = await fetch(`/api/admin/store/products/${product.id}/images`, { method: "POST", body: form, credentials: "same-origin" });
        const data = await res.json().catch(() => null);
        if (!res.ok) throw new Error((data as { detail?: string } | null)?.detail ?? "Upload failed.");
        latest = data as ShopProduct;
      }
      setProduct(latest);
      toast("Photo added");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Upload failed.", "critical");
    } finally {
      setBusy(false);
    }
  }

  async function moveImage(index: number, dir: -1 | 1) {
    if (!product) return;
    const ids = [...product.imageIds];
    const j = index + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[index], ids[j]] = [ids[j]!, ids[index]!];
    setProduct(await api<ShopProduct>(`/admin/store/products/${product.id}/images`, { method: "PUT", body: { imageIds: ids } }));
  }

  async function removeImage(imageId: number) {
    if (!confirm("Remove this photo?")) return;
    setProduct(await api<ShopProduct>(`/admin/store/images/${imageId}`, { method: "DELETE" }));
  }

  if (error) return <ErrorNote message={error} />;
  if (!draft) return <GlassCard><LoadingRows /></GlassCard>;
  const liveUrl = product && product.status === "active" ? `https://steppeum.com/en/${product.store}/${product.slug}` : null;

  return (
    <div className="max-w-4xl">
      <Link href="/admin/store/products" className="mb-4 inline-flex items-center gap-1.5 text-sm text-[var(--hub-text-3)] hover:text-white">
        <ArrowLeft className="size-4" /> Products
      </Link>
      <PageHeader
        eyebrow="Store"
        title={isNew ? "New product" : draft.title || "Product"}
        description={isNew ? "Fill in the details and save; then you can add photos." : "Changes show on the website within about a minute."}
        actions={liveUrl ? <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--hub-accent)] hover:underline">View on website <ExternalLink className="size-3.5" /></a> : undefined}
      />

      <fieldset disabled={!editable || busy} className="space-y-6">
        <Section title="Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Store">
              {(fid) => (
                <Select id={fid} value={draft.store} onChange={(e) => set("store", e.target.value as Draft["store"])}>
                  <option value="art">Art: art.steppeum.com (paintings, prints)</option>
                  <option value="shop">Crafts: shop.steppeum.com</option>
                </Select>
              )}
            </Field>
            <Field label="Status" hint="Only Active products are on sale.">
              {(fid) => (
                <Select id={fid} value={draft.status} onChange={(e) => set("status", e.target.value as Draft["status"])}>
                  <option value="draft">Draft (hidden)</option>
                  <option value="active">Active (on sale)</option>
                  <option value="archived">Archived (hidden)</option>
                </Select>
              )}
            </Field>
            <Field label="Name" className="sm:col-span-2">
              {(fid) => <Input id={fid} value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Naadam horse race" />}
            </Field>
            <Field label="Category" hint="e.g. Paintings, Prints, Felt, Cashmere, Silver">
              {(fid) => <Input id={fid} value={draft.category} onChange={(e) => set("category", e.target.value)} />}
            </Field>
            <Field label="Web address (optional)" hint="Leave empty to make one from the name.">
              {(fid) => <Input id={fid} value={draft.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} placeholder="naadam-horse-race" />}
            </Field>
            <Field label="Description" className="sm:col-span-2">
              {(fid) => <Textarea id={fid} rows={6} value={draft.description} onChange={(e) => set("description", e.target.value)} placeholder="Materials, technique, who made it, care…" />}
            </Field>
            <label className="flex items-center gap-2 text-sm text-white">
              <input type="checkbox" checked={draft.madeToOrder} onChange={(e) => set("madeToOrder", e.target.checked)} /> Made to order
            </label>
            <Field label="Delivery time (optional)" hint="Shown on the product page.">
              {(fid) => <Input id={fid} value={draft.leadTime} onChange={(e) => set("leadTime", e.target.value)} placeholder="Ships in 2–3 weeks" />}
            </Field>
          </div>
        </Section>

        <Section title="Sizes / options and prices (USD)">
          <div className="space-y-3">
            {draft.variants.map((v, i) => (
              <div key={v.id ?? `new-${i}`} className="grid grid-cols-[1fr_7rem_7rem_auto] items-end gap-3">
                <Field label={i === 0 ? "Size or option" : " "}>{(fid) => <Input id={fid} value={v.label} onChange={(e) => setVariant(i, { label: e.target.value })} placeholder="50 × 70 cm" />}</Field>
                <Field label={i === 0 ? "Price $" : " "}>{(fid) => <Input id={fid} inputMode="decimal" value={v.priceUsd} onChange={(e) => setVariant(i, { priceUsd: e.target.value.replace(/[^0-9.]/g, "") })} placeholder="180" />}</Field>
                <Field label={i === 0 ? "In stock" : " "}>{(fid) => <Input id={fid} inputMode="numeric" value={v.stock} onChange={(e) => setVariant(i, { stock: e.target.value.replace(/[^0-9]/g, "") })} />}</Field>
                <Button variant="ghost" aria-label="Remove size" disabled={draft.variants.length === 1} onClick={() => set("variants", draft.variants.filter((_, n) => n !== i))}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
            <p className="text-xs text-[var(--hub-text-3)]">Leave “In stock” empty for made-to-order items. With a number, each order reduces it, and the size shows “Sold out” at 0.</p>
            <Button variant="secondary" size="sm" onClick={() => set("variants", [...draft.variants, { label: "", priceUsd: "", stock: "" }])}>
              <Plus className="size-4" /> Add a size / option
            </Button>
          </div>
        </Section>

        {editable && (
          <div className="flex gap-3">
            <Button variant="primary" loading={busy} onClick={() => void save()}>
              {isNew ? "Create product" : "Save changes"}
            </Button>
          </div>
        )}
      </fieldset>

      {product && (
        <Section title="Photos" className="mt-8">
          <div>
            <p className="mb-4 text-sm text-[var(--hub-text-3)]">The first photo is the main one. Use your own photos, or photos you have permission to use.</p>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.imageIds.map((imgId, i) => (
                <li key={imgId} className="overflow-hidden rounded-xl border border-[var(--hub-border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- staff preview */}
                  <img src={`/api/admin/store/images/${imgId}`} alt="" className="aspect-square w-full object-cover" />
                  {editable && (
                    <div className="flex justify-between p-1.5">
                      <Button variant="ghost" size="sm" aria-label="Move earlier" disabled={i === 0} onClick={() => void moveImage(i, -1)}><ArrowUp className="size-3.5" /></Button>
                      <Button variant="ghost" size="sm" aria-label="Move later" disabled={i === product.imageIds.length - 1} onClick={() => void moveImage(i, 1)}><ArrowDown className="size-3.5" /></Button>
                      <Button variant="ghost" size="sm" aria-label="Remove photo" onClick={() => void removeImage(imgId)}><Trash2 className="size-3.5" /></Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {editable && product.imageIds.length < 12 && (
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--hub-border)] px-4 py-3 text-sm text-white hover:border-white/40">
                <ImagePlus className="size-4" /> Add photos
                <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => void upload(e.target.files)} />
              </label>
            )}
          </div>
        </Section>
      )}
    </div>
  );
}
