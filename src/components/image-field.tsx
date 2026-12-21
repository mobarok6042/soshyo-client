"use client";

import { ImageUp } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { errorMessage, uploadImage } from "@/lib/api";
import { Photo } from "./photo";

// Photos are made smaller before the upload, so this only stops files a phone could not open.
const MAX_BYTES = 40 * 1024 * 1024;

/** Upload a photo or paste its link. Either way the form stores a web address. */
export function ImageField({ value, onChange, error }: { value: string; onChange: (url: string) => void; error?: string }) {
  const [isUploading, setUploading] = useState(false);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > MAX_BYTES) return void toast.error("Choose a photo smaller than 40 MB.");
    setUploading(true);
    try {
      onChange(await uploadImage(file));
      toast.success("Photo uploaded");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <span className="mb-1 block font-medium">Photo</span>
      <div className="flex items-center gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-field border border-base-300 bg-base-200">
          {/^https?:\/\/\S+\.\S+/.test(value) && <Photo src={value} alt="Selected photo" />}
        </div>
        <div className="flex-1 space-y-2">
          <label className={`btn btn-sm ${isUploading ? "btn-disabled" : ""}`}>
            {isUploading ? <span className="loading loading-spinner loading-xs" /> : <ImageUp className="size-4" aria-hidden />}
            {isUploading ? "Uploading" : "Upload photo"}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleFile} disabled={isUploading} />
          </label>
          <input
            type="url"
            aria-label="Photo link"
            placeholder="or paste a photo link (https://...)"
            className="input w-full"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
