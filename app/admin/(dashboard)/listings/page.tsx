"use client";

import { FeatureChip } from "@/components/ui/feature-chip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/format";
import {
  getServerEmptyWatches,
  getWatchesSnapshot,
} from "@/lib/storage/snapshots";
import { subscribeStorage, watchStore } from "@/lib/storage";
import type { Watch } from "@/lib/types";
import { X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

type FormState = {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  active: boolean;
  features: string[];
};

const emptyForm: FormState = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  active: true,
  features: [],
};

export default function AdminListingsPage() {
  const watches = useSyncExternalStore(
    subscribeStorage,
    getWatchesSnapshot,
    getServerEmptyWatches,
  );
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [featureInput, setFeatureInput] = useState("");
  const [error, setError] = useState("");

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFeatureInput("");
    setError("");
    setFormOpen(true);
  };

  const openEdit = (watch: Watch) => {
    setEditingId(watch.id);
    setForm({
      name: watch.name,
      description: watch.description,
      price: String(watch.price),
      imageUrl: watch.imageUrl,
      active: watch.active,
      features: watch.features ?? [],
    });
    setFeatureInput("");
    setError("");
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setFeatureInput("");
    setError("");
  };

  const addFeature = () => {
    const val = featureInput.trim();
    if (!val || form.features.includes(val)) return;
    setForm({ ...form, features: [...form.features, val] });
    setFeatureInput("");
  };

  const removeFeature = (f: string) =>
    setForm({ ...form, features: form.features.filter((x) => x !== f) });

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(form.price);
    if (!form.name.trim()) { setError("Name is required."); return; }
    if (Number.isNaN(price) || price < 0) { setError("Enter a valid price."); return; }
    if (!form.imageUrl.trim()) { setError("Image URL is required."); return; }
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price,
      imageUrl: form.imageUrl.trim(),
      active: form.active,
      features: form.features,
    };
    if (editingId) {
      watchStore.update(editingId, payload);
    } else {
      watchStore.create(payload);
    }
    closeForm();
  };

  const toggleActive = (watch: Watch) =>
    watchStore.update(watch.id, { active: !watch.active });

  const deleteWatch = (watch: Watch) => {
    if (!confirm(`Delete "${watch.name}"?`)) return;
    watchStore.delete(watch.id);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Listings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage watches in your catalog.</p>
        </div>
        <Button onClick={openCreate}>Add listing</Button>
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
          <div className="absolute inset-0 bg-black/40" aria-hidden onClick={closeForm} />
          <form
            onSubmit={submitForm}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-xl"
          >
            <h2 className="text-lg font-semibold">
              {editingId ? "Edit listing" : "New listing"}
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <Label htmlFor="list-name">Name</Label>
                <Input id="list-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="list-desc">Description</Label>
                <Input id="list-desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="list-price">Price (USD)</Label>
                <Input id="list-price" type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="list-image">Image URL</Label>
                <Input id="list-image" type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} required />
              </div>

              {/* Features */}
              <div>
                <Label>Features</Label>
                <div className="mt-1 flex gap-2">
                  <Input
                    placeholder="e.g. Sapphire Crystal"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addFeature(); } }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={addFeature}>Add</Button>
                </div>
                {form.features.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {form.features.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                        {f}
                        <button type="button" onClick={() => removeFeature(f)} className="ml-0.5 hover:text-foreground">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
                Visible on storefront
              </label>
            </div>
            {error && <p className="mt-3 text-sm text-red-600" role="alert">{error}</p>}
            <div className="mt-6 flex gap-2">
              <Button type="button" variant="secondary" onClick={closeForm}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      )}

      {watches.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No listings yet.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {watches.map((watch) => (
            <li
              key={watch.id}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center"
            >
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <img src={watch.imageUrl} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-foreground">{watch.name}</p>
                  {!watch.active && (
                    <span className="rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">Hidden</span>
                  )}
                </div>
                <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{watch.description}</p>
                {watch.features && watch.features.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {watch.features.map((f) => <FeatureChip key={f} label={f} />)}
                  </div>
                )}
                <p className="mt-1 text-sm font-bold" style={{ color: "hsl(43 74% 45%)" }}>
                  {formatPrice(watch.price)}
                </p>
              </div>
              <div className="flex flex-shrink-0 flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => openEdit(watch)}>Edit</Button>
                <Button size="sm" variant="outline" onClick={() => toggleActive(watch)}>{watch.active ? "Hide" : "Show"}</Button>
                <Button size="sm" variant="destructive" onClick={() => deleteWatch(watch)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
