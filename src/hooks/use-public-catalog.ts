import { useEffect, useState } from "react";
import { products as imageFallbackProducts, type Product } from "@/data/site";
import type { AdminProduct } from "@/lib/admin-store";
import { supabase } from "@/lib/supabase";

export type PublicSettings = {
  companyName: string;
  tagline: string;
  phone: string;
  additionalPhone: string;
  whatsapp: string;
  email: string;
  address: string;
  headOfficeAddress: string;
  logo: string;
  currency: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  tiktok: string;
  seoTitle: string;
  seoDescription: string;
};

export type PublicCatalog = {
  products: Product[];
  brands: {
    id: string;
    name: string;
    status: "active" | "draft";
    logo?: string;
    website?: string;
  }[];
  categories: {
    id: string;
    label: string;
    subtitle?: string;
    status: "active" | "draft";
  }[];
  settings: PublicSettings;
};

const fallbackMap = new Map(imageFallbackProducts.map((item) => [item.id, item]));

function mapAdminProduct(item: AdminProduct): Product {
  const existing = fallbackMap.get(item.id);
  return {
    id: item.id,
    name: item.name,
    categoryId: item.categoryId,
    ...(item.brandId ? { brandId: item.brandId } : {}),
    ...(item.model ? { model: item.model } : {}),
    ...(item.sku ? { sku: item.sku } : {}),
    ...(item.subcategory ? { subcategory: item.subcategory } : {}),
    summary: item.summary,
    specs: item.specs ?? [],
    ...(item.showPrice === false ||
    item.contactForPrice ||
    (item.price === undefined && item.salePrice === undefined)
      ? {}
      : { price: item.salePrice ?? item.price }),
    ...(item.priceUnit ? { priceUnit: item.priceUnit } : {}),
    image: item.image || existing?.image || imageFallbackProducts[0]?.image || "",
    alt: item.alt || item.name,
    ...(item.gallery?.length
      ? { gallery: item.gallery }
      : existing?.gallery
        ? { gallery: existing.gallery }
        : {}),
    searchCount: item.searchCount ?? 0,
    popularityScore: item.popularityScore ?? 0,
  };
}

export function usePublicCatalog() {
  const [catalog, setCatalog] = useState<PublicCatalog | null>(null);

  useEffect(() => {
    let active = true;
    const loadCatalog = async () => {
      try {
        const response = await fetch("/api/catalog", { cache: "no-store" });
        if (!response.ok) throw new Error(`Catalog request failed (${response.status}).`);
        const data = await response.json();
        if (!active) return;
        setCatalog({
          ...data,
          products: Array.isArray(data.products)
            ? data.products.map((p: AdminProduct) => mapAdminProduct(p))
            : [],
          categories: Array.isArray(data.categories) ? data.categories : [],
        });
      } catch (error) {
        console.error("Unable to load the live product catalog.", error);
      }
    };

    void loadCatalog();
    const channel = supabase?.channel("public-catalog-changes");
    if (supabase && channel) {
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "products" },
        loadCatalog,
      );
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "categories" },
        loadCatalog,
      );
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_settings" },
        loadCatalog,
      );
      channel.subscribe();
    }
    return () => {
      active = false;
      if (supabase && channel) void supabase.removeChannel(channel);
    };
  }, []);

  return catalog;
}
