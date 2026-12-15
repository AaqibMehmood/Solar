import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { FileUp, ImagePlus, LoaderCircle, PackageCheck } from "lucide-react";
import type { ProductImportDraft } from "@/lib/universal-product-importer";

type ImportBrand = { id: string; name: string };

type Props = {
  brands: ImportBrand[];
  existingImages: string[];
  onAutoFillForm: (draft: ProductImportDraft) => void;
  onSingleImageChange: (image: string) => void;
  onUploadImage: (file: File) => Promise<string>;
  onBulkImport: (
    drafts: ProductImportDraft[],
    brandImages: Record<string, string>,
  ) => Promise<{ imported: number; skipped: number }>;
};

function ImagePicker({
  label,
  image,
  existingImages,
  onChange,
  onUploadImage,
}: {
  label: string;
  image: string;
  existingImages: string[];
  onChange: (image: string) => void;
  onUploadImage: (file: File) => Promise<string>;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!preview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setUploading(true);
    setError("");
    setPreview(URL.createObjectURL(file));
    try {
      onChange(await onUploadImage(file));
      setPreview(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-medium text-slate-600">
          {label}
          <select
            value={existingImages.includes(image) ? image : ""}
            onChange={(event) => {
              setPreview(null);
              onChange(event.target.value);
            }}
            className="mt-1 h-10 w-full rounded-lg border bg-white px-2 text-sm"
          >
            <option value="">Select existing image</option>
            {existingImages.map((url) => (
              <option key={url} value={url}>
                {url.split("/").pop() || url}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-slate-600">
          Image URL
          <input
            value={image}
            onChange={(event) => {
              setPreview(null);
              onChange(event.target.value);
            }}
            placeholder="Paste an image URL"
            className="mt-1 h-10 w-full rounded-lg border px-2 text-sm"
          />
        </label>
        <label className="text-xs font-medium text-slate-600">
          Upload image
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            disabled={uploading}
            onChange={upload}
            className="mt-1 block w-full text-xs file:mr-2 file:rounded-md file:border-0 file:bg-emerald-50 file:px-2 file:py-2 file:font-semibold file:text-emerald-800"
          />
        </label>
      </div>
      <div className="flex items-center gap-2">
        {preview || image ? (
          <img
            src={preview || image}
            alt={`${label} preview`}
            className="h-14 w-14 rounded-lg border bg-white object-contain p-1"
          />
        ) : (
          <div className="grid h-14 w-14 place-items-center rounded-lg border border-dashed text-slate-400">
            <ImagePlus className="h-5 w-5" />
          </div>
        )}
        {uploading ? <LoaderCircle className="h-4 w-4 animate-spin text-emerald-700" /> : null}
      </div>
      {error ? <p className="text-xs text-red-700 sm:col-span-2">{error}</p> : null}
    </div>
  );
}

export function SmartProductFileImporter({
  brands,
  existingImages,
  onAutoFillForm,
  onSingleImageChange,
  onUploadImage,
  onBulkImport,
}: Props) {
  const [drafts, setDrafts] = useState<ProductImportDraft[]>([]);
  const [brandImages, setBrandImages] = useState<Record<string, string>>({});
  const [singleImage, setSingleImage] = useState("");
  const [warning, setWarning] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [selectedDraft, setSelectedDraft] = useState("");
  const [importResult, setImportResult] = useState("");

  const brandGroups = useMemo(() => {
    const groups = new Map<string, { key: string; name: string }>();
    for (const draft of drafts) {
      const brand = brands.find((entry) => entry.id === draft.brandId);
      const name = brand?.name || draft.brandRaw.trim() || "Unbranded";
      const key = brand?.id || name.trim().toLowerCase();
      if (!groups.has(key)) groups.set(key, { key, name });
    }
    return [...groups.values()];
  }, [brands, drafts]);

  const parseFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    setWarning("");
    setImportResult("");
    setSelectedDraft("");
    setDrafts([]);
    setBrandImages({});
    setSingleImage("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/admin/products/parse", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as {
        drafts?: ProductImportDraft[];
        warning?: string;
        error?: string;
      };
      if (!response.ok || !result.drafts) {
        throw new Error(result.error || "Unable to parse product file.");
      }
      setDrafts(result.drafts);
      setWarning(result.warning || "");
      if (!result.drafts.length && !result.warning) {
        setWarning("No products were found. Check that the file includes product names.");
      }
      const singleDraft = result.drafts[0];
      if (result.drafts.length === 1 && singleDraft) onAutoFillForm(singleDraft);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to parse product file.");
    } finally {
      setBusy(false);
    }
  };

  const selectDraft = (index: string) => {
    setSelectedDraft(index);
    const draft = drafts[Number(index)];
    if (draft) onAutoFillForm(draft);
  };

  const importAll = async () => {
    setBusy(true);
    setError("");
    try {
      const result = await onBulkImport(drafts, brandImages);
      setImportResult(
        `Imported ${result.imported} product${result.imported === 1 ? "" : "s"}; skipped ${result.skipped} duplicate or incomplete item${result.skipped === 1 ? "" : "s"}.`,
      );
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Bulk import failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mb-5 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-800">
          <FileUp className="h-5 w-5" />
        </div>
        <div className="mr-auto">
          <h2 className="font-semibold">Smart product importer</h2>
          <p className="text-xs text-slate-500">
            Import product details from text, spreadsheets, Word documents or selectable-text PDFs.
          </p>
        </div>
        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
          {busy ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <FileUp className="h-4 w-4" />
          )}
          Import File
          <input
            type="file"
            accept=".txt,.csv,.xlsx,.xls,.docx,.pdf"
            disabled={busy}
            onChange={parseFile}
            className="sr-only"
          />
        </label>
      </div>

      {warning ? (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          {warning}
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}
      {drafts.length === 1 ? (
        <div className="mt-4 rounded-xl border bg-slate-50 p-4">
          <p className="mb-3 text-sm font-semibold">
            One product detected: {drafts[0]?.name}. Its details are loaded into the product form.
          </p>
          <ImagePicker
            label="Product image"
            image={singleImage}
            existingImages={existingImages}
            onChange={(image) => {
              setSingleImage(image);
              onSingleImageChange(image);
            }}
            onUploadImage={onUploadImage}
          />
        </div>
      ) : null}
      {drafts.length > 1 ? (
        <div className="mt-4 space-y-4 rounded-xl border bg-slate-50 p-4">
          <div className="flex flex-wrap items-end gap-3">
            <p className="mr-auto text-sm font-semibold">
              {drafts.length} products detected across {brandGroups.length} brand
              {brandGroups.length === 1 ? "" : "s"}.
            </p>
            <label className="text-xs font-medium text-slate-600">
              Load an item into the form
              <select
                value={selectedDraft}
                onChange={(event) => selectDraft(event.target.value)}
                className="mt-1 h-10 w-full min-w-56 rounded-lg border bg-white px-3 text-sm"
              >
                <option value="">Choose a product to inspect</option>
                {drafts.map((draft, index) => (
                  <option key={`${draft.sku}-${draft.name}-${index}`} value={index}>
                    {draft.name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={importAll}
              disabled={busy}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              <PackageCheck className="h-4 w-4" />
              Import All
            </button>
          </div>
          <div className="space-y-3">
            {brandGroups.map((brand) => (
              <div key={brand.key} className="rounded-lg border bg-white p-3">
                <p className="mb-2 text-sm font-semibold">{brand.name}</p>
                <ImagePicker
                  label={`${brand.name} image`}
                  image={brandImages[brand.key] || ""}
                  existingImages={existingImages}
                  onChange={(image) =>
                    setBrandImages((current) => ({ ...current, [brand.key]: image }))
                  }
                  onUploadImage={onUploadImage}
                />
              </div>
            ))}
          </div>
          {importResult ? (
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
              {importResult}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
