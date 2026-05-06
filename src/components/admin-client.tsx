"use client";

import { useMemo, useRef, useState } from "react";

import { CATEGORIES, CONDITIONS, DEFAULT_PICKUP_LOCATION, ROOMS, STATUS_OPTIONS } from "@/lib/constants";
import { compressImageFile } from "@/lib/image";
import type { Inquiry, SaleItem } from "@/lib/types";
import { useUploadThing } from "@/lib/uploadthing";
import { formatPrice } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

type AdminClientProps = {
  items: SaleItem[];
  inquiries: Inquiry[];
  uploadthingEnabled: boolean;
};

type ImageDraft = {
  id: string;
  url: string;
  alt: string;
};

type ItemFormState = {
  title: string;
  price: string;
  room: SaleItem["room"];
  category: SaleItem["category"];
  condition: SaleItem["condition"];
  status: SaleItem["status"];
  description: string;
  pickupLocation: string;
  bundleLabel: string;
  manualImageUrl: string;
};

export function AdminClient({
  items: initialItems,
  inquiries: initialInquiries,
  uploadthingEnabled,
}: AdminClientProps) {
  const [items, setItems] = useState(initialItems);
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState<ImageDraft[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<ItemFormState>({
    title: "",
    price: "",
    room: ROOMS[0],
    category: CATEGORIES[0],
    condition: CONDITIONS[1],
    status: STATUS_OPTIONS[0],
    description: "",
    pickupLocation: DEFAULT_PICKUP_LOCATION,
    bundleLabel: "",
    manualImageUrl: "",
  });

  const inquiryCount = useMemo(
    () => inquiries.filter((entry) => entry.status !== "closed").length,
    [inquiries],
  );
  const { startUpload } = useUploadThing("itemImageUploader");

  async function createItem() {
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/admin/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          price: Number(form.price),
          room: form.room,
          category: form.category,
          condition: form.condition,
          status: form.status,
          description: form.description,
          pickupLocation: form.pickupLocation,
          bundleLabel: form.bundleLabel || null,
          images: images.map((image, index) => ({
            id: image.id,
            url: image.url,
            alt: image.alt || form.title,
            sortOrder: index,
          })),
        }),
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? "Unable to save item.");
      }

      const body = (await response.json()) as { item: SaleItem };
      setItems((current) => [body.item, ...current]);
      setForm({
        title: "",
        price: "",
        room: ROOMS[0],
        category: CATEGORIES[0],
        condition: CONDITIONS[1],
        status: STATUS_OPTIONS[0],
        description: "",
        pickupLocation: DEFAULT_PICKUP_LOCATION,
        bundleLabel: "",
        manualImageUrl: "",
      });
      setImages([]);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Unable to save item.");
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(itemId: string, status: SaleItem["status"]) {
    const response = await fetch(`/api/admin/items/${itemId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      return;
    }

    setItems((current) =>
      current.map((item) => (item.id === itemId ? { ...item, status } : item)),
    );
  }

  async function updateInquiry(inquiryId: string, status: Inquiry["status"]) {
    const response = await fetch(`/api/admin/inquiries/${inquiryId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      return;
    }

    setInquiries((current) =>
      current.map((inquiry) =>
        inquiry.id === inquiryId ? { ...inquiry, status } : inquiry,
      ),
    );
  }

  function addManualImage() {
    if (!form.manualImageUrl.trim()) {
      return;
    }

    setImages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        url: form.manualImageUrl.trim(),
        alt: form.title || "Listing image",
      },
    ]);
    setForm((current) => ({ ...current, manualImageUrl: "" }));
  }

  function moveImage(index: number, direction: -1 | 1) {
    setImages((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current.length) {
        return current;
      }

      const next = [...current];
      const [image] = next.splice(index, 1);
      next.splice(nextIndex, 0, image);
      return next;
    });
  }

  async function uploadFiles(files: FileList | null) {
    if (!files || files.length === 0) {
      return;
    }

    setUploading(true);
    setError("");

    try {
      const compressedFiles = await Promise.all(
        Array.from(files).map((file) => compressImageFile(file)),
      );
      const result = await startUpload(compressedFiles);

      const incoming =
        result?.map((entry) => ({
          id: crypto.randomUUID(),
          url: entry.ufsUrl,
          alt: form.title || "Listing image",
        })) ?? [];

      setImages((current) => [...current, ...incoming]);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Unable to upload images.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Admin</p>
          <h1 className="text-2xl font-medium tracking-[-0.03em] text-black">Quick add</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Title</span>
            <input
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              className="h-11 w-full border border-zinc-200 px-3 outline-none focus:border-black"
            />
          </label>
          <label className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Price</span>
            <input
              value={form.price}
              onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
              className="h-11 w-full border border-zinc-200 px-3 outline-none focus:border-black"
            />
          </label>
          <SelectField label="Room" value={form.room} onChange={(value) => setForm((current) => ({ ...current, room: value as SaleItem["room"] }))} options={ROOMS} />
          <SelectField label="Category" value={form.category} onChange={(value) => setForm((current) => ({ ...current, category: value as SaleItem["category"] }))} options={CATEGORIES} />
          <SelectField label="Condition" value={form.condition} onChange={(value) => setForm((current) => ({ ...current, condition: value as SaleItem["condition"] }))} options={CONDITIONS} />
          <SelectField label="Status" value={form.status} onChange={(value) => setForm((current) => ({ ...current, status: value as SaleItem["status"] }))} options={STATUS_OPTIONS} />
        </div>

        <label className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Description</span>
          <textarea
            rows={4}
            value={form.description}
            onChange={(event) =>
              setForm((current) => ({ ...current, description: event.target.value }))
            }
            className="w-full border border-zinc-200 px-3 py-3 outline-none focus:border-black"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Pickup location</span>
            <input
              value={form.pickupLocation}
              onChange={(event) =>
                setForm((current) => ({ ...current, pickupLocation: event.target.value }))
              }
              className="h-11 w-full border border-zinc-200 px-3 outline-none focus:border-black"
            />
          </label>
          <label className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Bundle label</span>
            <input
              value={form.bundleLabel}
              onChange={(event) =>
                setForm((current) => ({ ...current, bundleLabel: event.target.value }))
              }
              placeholder="Optional"
              className="h-11 w-full border border-zinc-200 px-3 outline-none focus:border-black"
            />
          </label>
        </div>

        <div className="space-y-4 border-t border-zinc-200 pt-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Images</p>
              <p className="mt-2 text-sm text-zinc-500">
                Upload from camera roll here. Images are lightly compressed before upload.
              </p>
            </div>
            {uploadthingEnabled ? (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(event) => void uploadFiles(event.target.files)}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="h-11 bg-black px-5 text-[11px] uppercase tracking-[0.28em] text-white disabled:opacity-60"
                >
                  {uploading ? "Uploading" : "Choose photos"}
                </button>
              </>
            ) : null}
          </div>

          <div className="flex gap-2">
            <input
              value={form.manualImageUrl}
              onChange={(event) =>
                setForm((current) => ({ ...current, manualImageUrl: event.target.value }))
              }
              placeholder="Paste image URL"
              className="h-11 flex-1 border border-zinc-200 px-3 outline-none focus:border-black"
            />
            <button
              type="button"
              onClick={addManualImage}
              className="h-11 border border-black px-4 text-[11px] uppercase tracking-[0.24em]"
            >
              Add
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {images.map((image, index) => (
              <div key={image.id} className="space-y-3 border border-zinc-200 p-3">
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.url} alt={image.alt} className="h-full w-full object-cover" />
                </div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  <span>{index === 0 ? "Cover" : `Image ${index + 1}`}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => moveImage(index, -1)}>
                      Up
                    </button>
                    <button type="button" onClick={() => moveImage(index, 1)}>
                      Down
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setImages((current) => current.filter((entry) => entry.id !== image.id))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-6">
          {error ? <p className="text-sm text-red-600">{error}</p> : <span />}
          <button
            type="button"
            onClick={createItem}
            disabled={saving}
            className="h-11 min-w-40 bg-black px-5 text-[11px] uppercase tracking-[0.28em] text-white disabled:opacity-60"
          >
            {saving ? "Saving" : "Save item"}
          </button>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Open inquiries</p>
            <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-black">
              {inquiryCount}
            </h2>
          </div>
          <p className="text-[12px] text-zinc-500">{items.length} listings</p>
        </div>

        <div className="space-y-6">
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className="border-b border-zinc-200 pb-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{inquiry.buyerName}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    {inquiry.contactType}: {inquiry.contactValue}
                  </p>
                  <p className="text-xs text-zinc-500">/{inquiry.itemSlug}</p>
                </div>
                <StatusBadge status={inquiry.status} />
              </div>
              {inquiry.note ? <p className="mt-3 text-sm text-zinc-600">{inquiry.note}</p> : null}
              <div className="mt-4 flex gap-2">
                {(["new", "reply-soon", "closed"] as Inquiry["status"][]).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateInquiry(inquiry.id, status)}
                    className="border border-zinc-200 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-zinc-500 hover:border-black hover:text-black"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 border-t border-zinc-200 pt-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Listings</p>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 border-b border-zinc-200 pb-3">
                <div>
                  <p className="text-sm font-medium text-black">{item.title}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    {formatPrice(item.price)} / {item.room}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <select
                    value={item.status}
                    onChange={(event) => updateStatus(item.id, event.target.value as SaleItem["status"])}
                    className="h-9 border border-zinc-200 bg-white px-3 text-[10px] uppercase tracking-[0.24em] outline-none focus:border-black"
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="space-y-2">
      <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full border border-zinc-200 bg-white px-3 uppercase tracking-[0.16em] outline-none focus:border-black"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
