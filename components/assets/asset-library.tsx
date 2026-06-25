"use client";

import { OSCard } from "@/components/dashboard/os-card";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type AssetItem = {
  id: string;
  name: string;
  type: "image" | "video" | "audio" | "music" | "document";
  thumbnailUrl: string;
  prompt: string;
  providerId: string;
  tags: string[];
  folder: string;
  isFavorite: boolean;
  isArchived: boolean;
  createdAt: string;
};

const folders = ["Inbox", "Campaign", "Archive", "Favorites"] as const;

export function AssetLibrary() {
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAssets() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/assets?search=${encodeURIComponent(search)}&type=${type}&sort=${sort}`,
        { cache: "no-store" },
      );
      const data = (await response.json()) as { assets: AssetItem[] };
      setAssets(data.assets);
    } catch {
      setError("Unable to load assets.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAssets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, type, sort]);

  const groupedAssets = useMemo(
    () =>
      folders.map((folder) => ({
        folder,
        items: assets.filter((asset) => asset.folder === folder || (folder === "Favorites" && asset.isFavorite)),
      })),
    [assets],
  );

  async function moveAsset(assetId: string, folder: string) {
    await fetch(`/api/assets/${assetId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder, isArchived: folder === "Archive" }),
    });
    await loadAssets();
  }

  async function toggleFavorite(assetId: string, isFavorite: boolean) {
    await fetch(`/api/assets/${assetId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFavorite: !isFavorite }),
    });
    await loadAssets();
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 lg:grid-cols-3">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search assets..."
          className="h-12 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none"
        />
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="h-12 rounded-2xl border border-white/10 bg-[#11131a] px-4 text-white outline-none"
        >
          <option value="all">All types</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
          <option value="audio">Audio</option>
          <option value="music">Music</option>
          <option value="document">Documents</option>
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="h-12 rounded-2xl border border-white/10 bg-[#11131a] px-4 text-white outline-none"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="name">Name</option>
        </select>
      </div>

      {loading ? <p className="text-sm text-white/45">Loading assets…</p> : null}
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      <div className="grid gap-4 xl:grid-cols-4">
        {groupedAssets.map((group) => (
          <OSCard key={group.folder} title={group.folder} eyebrow={`${group.items.length} assets`} className="p-4">
            <div
              className="min-h-[220px] space-y-3"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const assetId = event.dataTransfer.getData("text/plain");
                if (assetId) {
                  void moveAsset(assetId, group.folder);
                }
              }}
            >
              {group.items.map((asset) => (
                <article
                  key={asset.id}
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData("text/plain", asset.id)}
                  className="rounded-[22px] border border-white/8 bg-white/[0.03] p-3"
                >
                  <div className="relative h-28 w-full overflow-hidden rounded-[18px]">
                    <Image src={asset.thumbnailUrl} alt={asset.name} fill className="object-cover" unoptimized />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-white">{asset.name}</p>
                      <button
                        onClick={() => void toggleFavorite(asset.id, asset.isFavorite)}
                        className="text-xs uppercase tracking-[0.2em] text-lime"
                      >
                        {asset.isFavorite ? "Fav" : "Save"}
                      </button>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/45">{asset.prompt}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {asset.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/[0.05] px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-white/38">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </OSCard>
        ))}
      </div>
    </div>
  );
}
